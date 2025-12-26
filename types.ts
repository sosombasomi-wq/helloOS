import React from 'react';

export interface SystemSettings {
  themeUrl: string;
  profileImageUrl: string;
  brightness: number;
  volume: number;
  language: 'EN' | 'AR' | 'FR';
  userName: string;
  autoIdle: boolean;
}

export interface WindowInstance {
  id: string;
  title: string;
  icon: React.ReactNode;
  url?: string;
  isMaximized: boolean;
  isMinimized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  content?: React.ReactNode;
}

export enum AppType {
  IFRAME = 'IFRAME',
  INTERNAL = 'INTERNAL'
}

export interface AppConfig {
  id: string;
  name: string;
  icon: React.ReactNode;
  url?: string;
  type: AppType;
}