export interface UploadResult {
  key: string;
  contentType: string;
  size: number;
  url?: string;
}

export interface StorageConfig {
  endpoint: string;
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
}
