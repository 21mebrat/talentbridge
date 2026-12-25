export type AppConfig = {
  nodeEnv: string;
  name: string;
  corsOrigins: string[];
  port: number;
  apiPrefix: string;
  fallbackLanguage: string;
  headerLanguage: string;
};  