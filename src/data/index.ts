/**
 * Database & Data Access Layer (Repository Pattern)
 * Centraliza y normaliza todos los contratos de datos, entidades y métodos de consulta.
 * Diseñado para facilitar la escalabilidad, mantenimiento y actualizaciones continuas del portafolio.
 */

export * from './profile';
export * from './projects';
export * from './experience';
export * from './skills';
export * from './certifications';
export * from './humanSide';
export * from './terminalCommands';

import { profile, type ProfileData } from './profile';
import { projects, flagshipProject, type Project } from './projects';
import { experiences, type CompanyExperience, type ClientProject } from './experience';
import { skillCategories, type SkillCategory, type SkillItem } from './skills';
import { certifications, type Certification } from './certifications';
import { humanSideItems, type HumanSideItem } from './humanSide';

/**
 * Consulta de perfil y metadatos maestros
 */
export function getProfile(): ProfileData {
  return profile;
}

/**
 * Consulta de proyectos
 */
export function getAllProjects(): Project[] {
  return [flagshipProject, ...projects];
}

export function getCuratedProjects(): Project[] {
  return projects;
}

export function getFlagshipProject(): Project {
  return flagshipProject;
}

export function getProjectById(id: string): Project | undefined {
  if (flagshipProject.id === id) return flagshipProject;
  return projects.find(p => p.id === id);
}

export function getProjectsByCategory(category: Project['category']): Project[] {
  return projects.filter(p => p.category === category);
}

/**
 * Consulta de experiencia laboral y proyectos de clientes
 */
export function getAllExperiences(): CompanyExperience[] {
  return experiences;
}

export function getCurrentCompany(): CompanyExperience | undefined {
  return experiences.find(e => e.isCurrent);
}

export function getClientProjectsByIndustry(industry: ClientProject['industry'] | 'all'): ClientProject[] {
  const current = getCurrentCompany();
  if (!current) return [];
  if (industry === 'all') return current.projects;
  return current.projects.filter(p => p.industry === industry);
}

/**
 * Consulta de habilidades y matriz tecnológica
 */
export function getAllSkillCategories(): SkillCategory[] {
  return skillCategories;
}

export function getHighlightedSkills(): SkillItem[] {
  const all: SkillItem[] = [];
  for (const cat of skillCategories) {
    for (const skill of cat.skills) {
      if (skill.highlight) all.push(skill);
    }
  }
  return all;
}

/**
 * Consulta de certificaciones
 */
export function getAllCertifications(): Certification[] {
  return certifications;
}

export function getCertificationsByIssuer(issuer: Certification['issuer']): Certification[] {
  return certifications.filter(c => c.issuer === issuer);
}

/**
 * Consulta del lado humano, arte y voluntariado
 */
export function getHumanSideItems(): HumanSideItem[] {
  return humanSideItems;
}
