import { supabase, supabaseAdmin, Tables, Inserts, Updates } from './supabase';
import OpenAIService from './openai';
import PinataService from './pinata';
import StripeService from './stripe';
import { v4 as uuidv4 } from 'uuid';

export class DataService {
  // User Management
  static async createUser(userData: Inserts<'users'>): Promise<Tables<'users'> | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert(userData)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating user:', error);
      return null;
    }
  }

  static async getUser(userId: string): Promise<Tables<'users'> | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  }

  static async updateUser(userId: string, updates: Updates<'users'>): Promise<Tables<'users'> | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  }

  // KYR Guides Management
  static async getGuides(
    category?: string,
    state?: string,
    isPremium?: boolean
  ): Promise<Tables<'kyr_guides'>[]> {
    try {
      let query = supabase.from('kyr_guides').select('*');

      if (category) {
        query = query.eq('category', category);
      }

      if (state) {
        query = query.or(`state_specific.is.null,state_specific.eq.${state}`);
      }

      if (isPremium !== undefined) {
        query = query.eq('is_premium', isPremium);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting guides:', error);
      return [];
    }
  }

  static async getGuide(guideId: string): Promise<Tables<'kyr_guides'> | null> {
    try {
      const { data, error } = await supabase
        .from('kyr_guides')
        .select('*')
        .eq('guide_id', guideId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error getting guide:', error);
      return null;
    }
  }

  static async createGuide(guideData: Inserts<'kyr_guides'>): Promise<Tables<'kyr_guides'> | null> {
    try {
      const { data, error } = await supabaseAdmin
        .from('kyr_guides')
        .insert({
          ...guideData,
          guide_id: guideData.guide_id || uuidv4()
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating guide:', error);
      return null;
    }
  }

  // State Law Summaries
  static async getStateLawSummary(state: string, category?: string): Promise<Tables<'state_law_summaries'> | null> {
    try {
      let query = supabase
        .from('state_law_summaries')
        .select('*')
        .eq('state', state);

      if (category) {
        query = query.eq('category', category);
      }

      const { data, error } = await query.single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error getting state law summary:', error);
      return null;
    }
  }

  static async generateStateLawSummary(state: string, category: string): Promise<Tables<'state_law_summaries'> | null> {
    try {
      // Generate summary using OpenAI
      const summary = await OpenAIService.generateStateLawSummary(state, category);

      // Save to database
      const { data, error } = await supabaseAdmin
        .from('state_law_summaries')
        .upsert({
          state,
          category,
          summary,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error generating state law summary:', error);
      return null;
    }
  }

  // Scripts Management
  static async getScripts(
    language?: string,
    scenario?: string,
    isPremium?: boolean
  ): Promise<Tables<'scripts'>[]> {
    try {
      let query = supabase.from('scripts').select('*');

      if (language) {
        query = query.eq('language', language);
      }

      if (scenario) {
        query = query.eq('scenario', scenario);
      }

      if (isPremium !== undefined) {
        query = query.eq('is_premium', isPremium);
      }

      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting scripts:', error);
      return [];
    }
  }

  static async generateScript(
    scenario: string,
    language: string,
    state?: string,
    context?: string
  ): Promise<Tables<'scripts'> | null> {
    try {
      // Generate script using OpenAI
      const scriptText = await OpenAIService.generateScript({
        scenario,
        language,
        state,
        context
      });

      // Save to database
      const { data, error } = await supabaseAdmin
        .from('scripts')
        .insert({
          script_id: uuidv4(),
          language,
          scenario,
          text: scriptText,
          is_premium: true // Generated scripts are premium
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error generating script:', error);
      return null;
    }
  }

  // Interaction Logs
  static async createInteractionLog(
    userId: string,
    location: string,
    notes: string,
    recordingFile?: File | Blob
  ): Promise<Tables<'interaction_logs'> | null> {
    try {
      let recordingUrl: string | undefined;

      // Upload recording to IPFS if provided
      if (recordingFile) {
        const timestamp = new Date().toISOString();
        const uploadResult = await PinataService.uploadInteractionRecording(
          recordingFile,
          userId,
          location,
          timestamp
        );
        recordingUrl = PinataService.getIPFSUrl(uploadResult.IpfsHash);
      }

      // Save interaction log
      const { data, error } = await supabase
        .from('interaction_logs')
        .insert({
          log_id: uuidv4(),
          user_id: userId,
          location,
          notes,
          recording_url: recordingUrl,
          metadata: {
            timestamp: new Date().toISOString(),
            userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : null
          }
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating interaction log:', error);
      return null;
    }
  }

  static async getUserInteractionLogs(userId: string): Promise<Tables<'interaction_logs'>[]> {
    try {
      const { data, error } = await supabase
        .from('interaction_logs')
        .select('*')
        .eq('user_id', userId)
        .order('timestamp', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting user interaction logs:', error);
      return [];
    }
  }

  // Shareable Cards
  static async createShareableCard(
    userId: string,
    title: string,
    content: string,
    state: string,
    category: string
  ): Promise<Tables<'shareable_cards'> | null> {
    try {
      // Generate optimized content using OpenAI
      const optimizedContent = await OpenAIService.generateShareableCard({
        title,
        content,
        state,
        category
      });

      // Create card data
      const cardData = {
        id: uuidv4(),
        user_id: userId,
        title,
        content: optimizedContent,
        state,
        category,
        created_at: new Date().toISOString()
      };

      // Upload to IPFS for permanent storage
      const uploadResult = await PinataService.uploadShareableCard(cardData, userId);
      const ipfsUrl = PinataService.getIPFSUrl(uploadResult.IpfsHash);

      // Save to database
      const { data, error } = await supabase
        .from('shareable_cards')
        .insert({
          ...cardData,
          image_url: ipfsUrl
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error creating shareable card:', error);
      return null;
    }
  }

  static async getUserShareableCards(userId: string): Promise<Tables<'shareable_cards'>[]> {
    try {
      const { data, error } = await supabase
        .from('shareable_cards')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting user shareable cards:', error);
      return [];
    }
  }

  // Subscription Management
  static async updateUserSubscription(
    userId: string,
    subscriptionStatus: 'free' | 'pro'
  ): Promise<Tables<'users'> | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update({ subscription_status: subscriptionStatus })
        .eq('user_id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating user subscription:', error);
      return null;
    }
  }

  static async getUserSubscriptionStatus(userId: string): Promise<{
    dbStatus: 'free' | 'pro';
    stripeStatus: 'free' | 'pro';
    subscription?: any;
  }> {
    try {
      // Get status from database
      const user = await this.getUser(userId);
      const dbStatus = user?.subscription_status || 'free';

      // Get status from Stripe
      const stripeResult = await StripeService.getUserSubscriptionStatus(userId);

      return {
        dbStatus,
        stripeStatus: stripeResult.status,
        subscription: stripeResult.subscription
      };
    } catch (error) {
      console.error('Error getting user subscription status:', error);
      return {
        dbStatus: 'free',
        stripeStatus: 'free'
      };
    }
  }

  // Analytics and Metrics
  static async getAppMetrics(): Promise<{
    totalUsers: number;
    totalGuides: number;
    totalInteractions: number;
    totalCards: number;
  }> {
    try {
      const [usersResult, guidesResult, interactionsResult, cardsResult] = await Promise.all([
        supabase.from('users').select('user_id', { count: 'exact', head: true }),
        supabase.from('kyr_guides').select('guide_id', { count: 'exact', head: true }),
        supabase.from('interaction_logs').select('log_id', { count: 'exact', head: true }),
        supabase.from('shareable_cards').select('id', { count: 'exact', head: true })
      ]);

      return {
        totalUsers: usersResult.count || 0,
        totalGuides: guidesResult.count || 0,
        totalInteractions: interactionsResult.count || 0,
        totalCards: cardsResult.count || 0
      };
    } catch (error) {
      console.error('Error getting app metrics:', error);
      return {
        totalUsers: 0,
        totalGuides: 0,
        totalInteractions: 0,
        totalCards: 0
      };
    }
  }

  // Search functionality
  static async searchContent(
    query: string,
    type: 'guides' | 'scripts' | 'all' = 'all'
  ): Promise<{
    guides: Tables<'kyr_guides'>[];
    scripts: Tables<'scripts'>[];
  }> {
    try {
      const results: {
        guides: Tables<'kyr_guides'>[];
        scripts: Tables<'scripts'>[];
      } = { guides: [], scripts: [] };

      if (type === 'guides' || type === 'all') {
        const { data: guides } = await supabase
          .from('kyr_guides')
          .select('*')
          .or(`title.ilike.%${query}%,content.ilike.%${query}%,category.ilike.%${query}%`)
          .limit(10);
        
        results.guides = guides || [];
      }

      if (type === 'scripts' || type === 'all') {
        const { data: scripts } = await supabase
          .from('scripts')
          .select('*')
          .or(`scenario.ilike.%${query}%,text.ilike.%${query}%`)
          .limit(10);
        
        results.scripts = scripts || [];
      }

      return results;
    } catch (error) {
      console.error('Error searching content:', error);
      return { guides: [], scripts: [] };
    }
  }
}

export default DataService;
