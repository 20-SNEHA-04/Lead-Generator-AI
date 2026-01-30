import { leads, type Lead, type InsertLead } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  createLead(lead: InsertLead): Promise<Lead>;
  createLeads(leadsList: InsertLead[]): Promise<Lead[]>;
  getLeads(): Promise<Lead[]>;
}

export class DatabaseStorage implements IStorage {
  async createLead(insertLead: InsertLead): Promise<Lead> {
    const [lead] = await db.insert(leads).values(insertLead).returning();
    return lead;
  }

  async createLeads(leadsList: InsertLead[]): Promise<Lead[]> {
    if (leadsList.length === 0) return [];
    const results = await db.insert(leads).values(leadsList).returning();
    return results;
  }

  async getLeads(): Promise<Lead[]> {
    // Return most recent first
    return await db.select().from(leads).orderBy(leads.id);
  }
}

export const storage = new DatabaseStorage();
