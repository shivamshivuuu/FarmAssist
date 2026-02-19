import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

/**
 * Storage interface for Khet Setu farming application
 * 
 * TODO: Extend this interface to include farming-specific data operations:
 * - Crop disease analysis results
 * - User farm profiles and locations
 * - Weather data caching
 * - Market price history
 * - Learning progress tracking
 * - Contact form submissions
 * 
 * Current Status: Only basic user management - needs farming data models
 */
export interface IStorage {
  // ===========================================
  // EXISTING USER MANAGEMENT (TEMPLATE)
  // ===========================================
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // ===========================================
  // TODO: FARMING-SPECIFIC STORAGE METHODS
  // ===========================================
  
  // TODO: Crop Disease Detection Storage
  // saveCropAnalysis(analysis: CropAnalysis): Promise<CropAnalysis>;
  // getCropAnalysisHistory(userId: string): Promise<CropAnalysis[]>;
  
  // TODO: Farm Profile Storage  
  // saveFarmProfile(profile: FarmProfile): Promise<FarmProfile>;
  // getFarmProfile(userId: string): Promise<FarmProfile | undefined>;
  
  // TODO: Weather Data Caching
  // cacheWeatherData(location: string, data: WeatherData): Promise<void>;
  // getCachedWeatherData(location: string): Promise<WeatherData | undefined>;
  
  // TODO: Market Price Storage
  // saveMarketPrices(prices: MarketPrice[]): Promise<void>;
  // getMarketPrices(cropType: string): Promise<MarketPrice[]>;
  
  // TODO: Contact Form Storage
  // saveContactSubmission(submission: ContactForm): Promise<ContactForm>;
  // getContactSubmissions(): Promise<ContactForm[]>;
}

/**
 * In-memory storage implementation for development
 * 
 * NOTE: This is temporary storage that resets on server restart
 * TODO: Replace with database implementation (PostgreSQL/MongoDB) for production
 * 
 * Benefits of current approach:
 * - Fast development without database setup
 * - Simple CRUD operations
 * - Easy to test and debug
 * 
 * Limitations:
 * - Data lost on server restart
 * - Not suitable for production
 * - Limited query capabilities
 */
export class MemStorage implements IStorage {
  // Template user storage - will be extended for farming data
  private users: Map<string, User>;
  
  // TODO: Add farming-specific storage maps
  // private cropAnalyses: Map<string, CropAnalysis>;
  // private farmProfiles: Map<string, FarmProfile>;
  // private weatherCache: Map<string, WeatherData>;
  // private marketPrices: Map<string, MarketPrice[]>;
  // private contactSubmissions: Map<string, ContactForm>;

  constructor() {
    this.users = new Map();
    // TODO: Initialize farming data storage
    // this.cropAnalyses = new Map();
    // this.farmProfiles = new Map();
    // this.weatherCache = new Map();
    // this.marketPrices = new Map();
    // this.contactSubmissions = new Map();
  }

  // ===========================================
  // USER MANAGEMENT METHODS (TEMPLATE)
  // ===========================================
  
  /**
   * Get user by ID from in-memory storage
   */
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  /**
   * Find user by username (search operation)
   */
  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  /**
   * Create new user with auto-generated UUID
   */
  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // TODO: Implement farming-specific storage methods
  // Example:
  // async saveCropAnalysis(analysis: CropAnalysis): Promise<CropAnalysis> {
  //   const id = randomUUID();
  //   const fullAnalysis = { ...analysis, id, timestamp: new Date() };
  //   this.cropAnalyses.set(id, fullAnalysis);
  //   return fullAnalysis;
  // }
}

// Singleton instance for application-wide use
export const storage = new MemStorage();
