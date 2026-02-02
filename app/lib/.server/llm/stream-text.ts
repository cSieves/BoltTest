import { convertToModelMessages, type ModelMessage, streamText as _streamText, type UIMessage } from 'ai';
import { getSystemPrompt } from './prompts';
import { getPerplexity } from '~/lib/.server/providers/perplexity';

interface ToolResult<Name extends string, Args, Result> {
  toolCallId: string;
  toolName: Name;
  args: Args;
  result: Result;
}


export type Messages = UIMessage[];

export type StreamingOptions = Omit<Parameters<typeof _streamText>[0], 'model' | "prompt">;

export async function streamText(messages: Messages, env: Env, options?: StreamingOptions) {
  const totalMessage: ModelMessage[] = await convertToModelMessages(messages);
  return _streamText({
    model: getPerplexity(env.PERPLEXITY_API_KEY),
    system: getSystemPrompt(),
    messages: totalMessage,
    ...options
  });
}
