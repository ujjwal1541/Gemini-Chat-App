# Setup Guide - Gemini API Configuration

This guide will help you configure the Gemini API key to enable AI responses in the chatbot.

## Step 1: Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key (keep it secure!)

## Step 2: Configure the API Key in Supabase

### Option A: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **Edge Functions** in the left sidebar
3. Click on **Secrets** or **Settings**
4. Add a new secret:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: Paste your Gemini API key
5. Click **Save** or **Add Secret**

### Option B: Using Supabase CLI

If you have the Supabase CLI installed:

```bash
supabase secrets set GEMINI_API_KEY=your_api_key_here
```

## Step 3: Verify Configuration

1. Start your application: `npm run dev`
2. Create a new chat
3. Send a test message
4. You should receive an AI-generated response

If you see an error message about the API key not being configured, double-check that:
- The secret name is exactly `GEMINI_API_KEY` (case-sensitive)
- The API key is valid and active
- You've saved the secret in Supabase

## Troubleshooting

### "Gemini API key not configured" Error

**Solution**: Make sure you've added the `GEMINI_API_KEY` secret to your Supabase project's Edge Functions secrets.

### "Failed to get AI response" Error

**Possible causes**:
1. Invalid or expired API key
2. API quota exceeded (Gemini free tier has limits)
3. Network connectivity issues

**Solutions**:
- Verify your API key is correct
- Check your Gemini API quota at [Google AI Studio](https://makersuite.google.com/app/apikey)
- Try again after a few moments

### API Rate Limits

The free tier of Gemini API has rate limits:
- 60 requests per minute
- 1,500 requests per day

If you exceed these limits, you'll need to wait or upgrade to a paid plan.

## Security Notes

- Never commit API keys to version control
- The Edge Function keeps your API key secure on the server-side
- Users never see or have access to your Gemini API key
- API keys are stored securely in Supabase's encrypted secrets storage

## Need More Help?

- [Gemini API Documentation](https://ai.google.dev/docs)
- [Supabase Edge Functions Documentation](https://supabase.com/docs/guides/functions)
- [Supabase Secrets Management](https://supabase.com/docs/guides/functions/secrets)

---

Once configured, your chatbot will be fully functional and ready to use!
