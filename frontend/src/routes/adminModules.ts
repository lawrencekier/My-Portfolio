import { BookOpen, BriefcaseBusiness, CircleUserRound, FolderKanban, GraduationCap, Image, Inbox, LayoutDashboard, Link, Settings2, ShieldCheck, Sparkles, Trash2, Award } from 'lucide-react';

export const adminModules = [
  { slug: 'dashboard', title: 'Overview', Icon: LayoutDashboard, description: 'A clear view of your portfolio workspace.' },
  { slug: 'projects', title: 'Projects', Icon: FolderKanban, description: 'Project drafts, case studies, galleries, and publication controls will appear here after secure content management is connected.' },
  { slug: 'profile', title: 'Profile', Icon: CircleUserRound, description: 'Your public name, introduction, biography, and contact details will be managed here.' },
  { slug: 'skills', title: 'Skills', Icon: Sparkles, description: 'Skill categories and their connections to projects will be managed here.' },
  { slug: 'experience', title: 'Experience', Icon: BriefcaseBusiness, description: 'Work, internship, and other professional experience will be managed here.' },
  { slug: 'education', title: 'Education', Icon: GraduationCap, description: 'Education history and relevant details will be managed here.' },
  { slug: 'certificates', title: 'Certificates', Icon: Award, description: 'Certificate images, issuers, dates, and verification links will be managed here.' },
  { slug: 'blog', title: 'Articles', Icon: BookOpen, description: 'Article drafts and publication controls will be available here.' },
  { slug: 'social-links', title: 'Social links', Icon: Link, description: 'Approved public profile links and their display order will be managed here.' },
  { slug: 'media', title: 'Media library', Icon: Image, description: 'Validated uploads and asset references will be managed here after protected storage is connected.' },
  { slug: 'messages', title: 'Messages', Icon: Inbox, description: 'Contact submissions will appear here after the private inbox is connected.' },
  { slug: 'settings', title: 'Site settings', Icon: Settings2, description: 'Navigation, section visibility, SEO, and footer settings will be managed here.' },
  { slug: 'account', title: 'Account & security', Icon: ShieldCheck, description: 'Owner authentication, authenticator setup, and account security will be connected before content editing becomes available.' },
  { slug: 'trash', title: 'Trash', Icon: Trash2, description: 'Recoverable deleted content will appear here. Permanent deletion will require confirmation and reference checks.' },
];
