import { createPerplexity } from '@ai-sdk/perplexity';


export const getPerplexity = (apiKey: string) => {
  const perplexity = createPerplexity({
    apiKey: apiKey,
  });

  return perplexity("sonar-pro")
}
