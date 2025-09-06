import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-placeholder',
});

export interface ScriptGenerationRequest {
  scenario: string;
  language: string;
  state?: string;
  context?: string;
}

export interface ShareableCardRequest {
  title: string;
  content: string;
  state: string;
  category: string;
}

export class OpenAIService {
  /**
   * Generate context-aware scripts for legal interactions
   */
  static async generateScript(request: ScriptGenerationRequest): Promise<string> {
    try {
      const prompt = `Generate a clear, concise script for someone to use during a ${request.scenario} interaction with law enforcement. 

Requirements:
- Language: ${request.language}
- State: ${request.state || 'General US'}
- Context: ${request.context || 'Standard interaction'}
- Keep it under 100 words
- Focus on asserting rights clearly and respectfully
- Include specific phrases that are legally protective
- Avoid confrontational language

The script should help someone:
1. Assert their constitutional rights
2. Communicate clearly under pressure
3. Avoid self-incrimination
4. Request legal representation if needed

Format the response as a direct script without additional explanation.`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a legal rights advisor helping people understand their constitutional rights during law enforcement interactions. Provide clear, accurate, and legally sound advice.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 200,
        temperature: 0.3,
      });

      return completion.choices[0]?.message?.content || 'Unable to generate script at this time.';
    } catch (error) {
      console.error('Error generating script:', error);
      throw new Error('Failed to generate script');
    }
  }

  /**
   * Generate shareable card content summary
   */
  static async generateShareableCard(request: ShareableCardRequest): Promise<string> {
    try {
      const prompt = `Create a concise, shareable summary card for legal rights information.

Title: ${request.title}
Content: ${request.content}
State: ${request.state}
Category: ${request.category}

Requirements:
- Maximum 280 characters (social media friendly)
- Include key rights information
- Make it easily understandable
- Include relevant state-specific information if applicable
- Use clear, actionable language
- Format for easy sharing

Create a summary that someone could quickly read and understand their rights.`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are creating shareable legal rights content that helps people understand their constitutional rights in an accessible format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 150,
        temperature: 0.2,
      });

      return completion.choices[0]?.message?.content || 'Unable to generate shareable card at this time.';
    } catch (error) {
      console.error('Error generating shareable card:', error);
      throw new Error('Failed to generate shareable card');
    }
  }

  /**
   * Generate state-specific legal guidance
   */
  static async generateStateLawSummary(state: string, category: string): Promise<string> {
    try {
      const prompt = `Provide a comprehensive but concise summary of ${category} laws and rights in ${state}.

Requirements:
- Focus on citizen rights and protections
- Include specific state statutes or codes where relevant
- Highlight differences from federal law if any
- Keep it under 500 words
- Use clear, non-legal language
- Include practical advice for interactions
- Mention any unique state-specific protections

Categories to cover:
- Constitutional rights
- State-specific protections
- Practical guidance
- What to do/say
- What to avoid

Format as a structured summary with clear sections.`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a legal expert providing accurate, state-specific information about citizen rights and law enforcement interactions. Focus on practical, actionable guidance.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 800,
        temperature: 0.2,
      });

      return completion.choices[0]?.message?.content || 'Unable to generate state law summary at this time.';
    } catch (error) {
      console.error('Error generating state law summary:', error);
      throw new Error('Failed to generate state law summary');
    }
  }

  /**
   * Analyze and improve existing content
   */
  static async improveContent(content: string, contentType: 'guide' | 'script' | 'summary'): Promise<string> {
    try {
      const prompt = `Improve the following ${contentType} content for legal rights education:

Original Content:
${content}

Requirements:
- Maintain accuracy and legal soundness
- Improve clarity and readability
- Ensure it's accessible to general public
- Keep the same core message
- Make it more actionable
- Add specific phrases that are legally protective
- Ensure constitutional accuracy

Return only the improved content without additional commentary.`;

      const completion = await openai.chat.completions.create({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a legal writing expert specializing in making legal rights information accessible and actionable for the general public.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 600,
        temperature: 0.3,
      });

      return completion.choices[0]?.message?.content || content;
    } catch (error) {
      console.error('Error improving content:', error);
      return content; // Return original content if improvement fails
    }
  }
}

export default OpenAIService;
