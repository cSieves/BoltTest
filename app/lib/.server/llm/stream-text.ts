import { streamText as _streamText } from 'ai';
import { getSystemPrompt } from './prompts';
import { getPerplexity } from '~/lib/.server/providers/perplexity';

interface ToolResult<Name extends string, Args, Result> {
  toolCallId: string;
  toolName: Name;
  args: Args;
  result: Result;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  toolInvocations?: ToolResult<string, unknown, unknown>[];
}

export type Messages = Message[];

export type StreamingOptions = Omit<Parameters<typeof _streamText>[0], 'model' | "prompt">;

export function streamText(messages: Messages, env: Env, options?: StreamingOptions) {
  return _streamText({
    model: getPerplexity(env.PERPLEXITY_API_KEY),
    system: getSystemPrompt(),
    messages: messages,
    ...options
  });
}
