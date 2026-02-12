import { useState, useEffect } from 'react';
import { supabase, ChatSession, Message } from './lib/supabase';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';

function App() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    if (currentSessionId) {
      loadMessages(currentSessionId);
    }
  }, [currentSessionId]);

  const loadSessions = async () => {
    const { data, error } = await supabase
      .from('chat_sessions')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error loading sessions:', error);
      return;
    }

    setSessions(data || []);

    if (data && data.length > 0 && !currentSessionId) {
      setCurrentSessionId(data[0].id);
    }
  };

  const loadMessages = async (sessionId: string) => {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error loading messages:', error);
      return;
    }

    setMessages(data || []);
  };

  const createNewSession = async () => {
    const { data, error } = await supabase
      .from('chat_sessions')
      .insert([{ title: 'New Chat' }])
      .select()
      .single();

    if (error) {
      console.error('Error creating session:', error);
      return;
    }

    setSessions([data, ...sessions]);
    setCurrentSessionId(data.id);
    setMessages([]);
  };

  const updateSessionTitle = async (sessionId: string, firstMessage: string) => {
    const title = firstMessage.slice(0, 50) + (firstMessage.length > 50 ? '...' : '');

    const { error } = await supabase
      .from('chat_sessions')
      .update({ title, updated_at: new Date().toISOString() })
      .eq('id', sessionId);

    if (error) {
      console.error('Error updating session title:', error);
      return;
    }

    setSessions(sessions.map(s => s.id === sessionId ? { ...s, title } : s));
  };

  const sendMessage = async (content: string) => {
    if (!currentSessionId) {
      await createNewSession();
      return;
    }

    const userMessage = {
      session_id: currentSessionId,
      role: 'user' as const,
      content,
    };

    const { data: savedUserMessage, error: userError } = await supabase
      .from('messages')
      .insert([userMessage])
      .select()
      .single();

    if (userError) {
      console.error('Error saving user message:', userError);
      return;
    }

    setMessages([...messages, savedUserMessage]);

    if (messages.length === 0) {
      updateSessionTitle(currentSessionId, content);
    }

    setIsTyping(true);

    try {
      const conversationHistory = messages.map(m => ({
        role: m.role,
        content: m.content,
      }));

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: content,
          sessionId: currentSessionId,
          conversationHistory,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get AI response');
      }

      const assistantMessage = {
        session_id: currentSessionId,
        role: 'assistant' as const,
        content: data.response,
      };

      const { data: savedAssistantMessage, error: assistantError } = await supabase
        .from('messages')
        .insert([assistantMessage])
        .select()
        .single();

      if (assistantError) {
        console.error('Error saving assistant message:', assistantError);
        return;
      }

      setMessages([...messages, savedUserMessage, savedAssistantMessage]);

      await supabase
        .from('chat_sessions')
        .update({ updated_at: new Date().toISOString() })
        .eq('id', currentSessionId);

      loadSessions();
    } catch (error) {
      console.error('Error sending message:', error);
      alert(error instanceof Error ? error.message : 'Failed to get AI response. Please check that your Gemini API key is configured.');
    } finally {
      setIsTyping(false);
    }
  };

  const currentSession = sessions.find(s => s.id === currentSessionId);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onNewChat={createNewSession}
      />
      <ChatArea
        messages={messages}
        isTyping={isTyping}
        onSendMessage={sendMessage}
        sessionTitle={currentSession?.title || 'New Chat'}
      />
    </div>
  );
}

export default App;
