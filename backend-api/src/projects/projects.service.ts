import { Injectable } from "@nestjs/common";
import { randomUUID } from "node:crypto";

export interface ProjectRecord {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  document: unknown;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class ProjectsService {
  private readonly projects = new Map<string, ProjectRecord>();

  list(ownerId: string) {
    return [...this.projects.values()].filter((project) => project.ownerId === ownerId);
  }

  create(input: Pick<ProjectRecord, "ownerId" | "name" | "description" | "document">) {
    const now = new Date().toISOString();
    const project: ProjectRecord = {
      id: randomUUID(),
      ownerId: input.ownerId,
      name: input.name,
      description: input.description,
      document: input.document,
      createdAt: now,
      updatedAt: now
    };

    this.projects.set(project.id, project);
    return project;
  }

  update(id: string, patch: Partial<Pick<ProjectRecord, "name" | "description" | "document">>) {
    const current = this.projects.get(id);
    if (!current) return null;

    const updated: ProjectRecord = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString()
    };
    this.projects.set(id, updated);
    return updated;
  }
}
