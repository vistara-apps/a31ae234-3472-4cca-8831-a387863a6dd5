import axios from 'axios';

const PINATA_API_KEY = process.env.PINATA_API_KEY || 'placeholder-api-key';
const PINATA_SECRET_API_KEY = process.env.PINATA_SECRET_API_KEY || 'placeholder-secret-key';
const PINATA_BASE_URL = 'https://api.pinata.cloud';

export interface PinataUploadResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
  isDuplicate?: boolean;
}

export interface PinataMetadata {
  name?: string;
  keyvalues?: Record<string, string | number>;
}

export class PinataService {
  private static getHeaders() {
    return {
      'pinata_api_key': PINATA_API_KEY,
      'pinata_secret_api_key': PINATA_SECRET_API_KEY,
    };
  }

  /**
   * Upload a file to IPFS via Pinata
   */
  static async uploadFile(
    file: File | Blob,
    metadata?: PinataMetadata
  ): Promise<PinataUploadResponse> {
    try {
      const formData = new FormData();
      formData.append('file', file);

      if (metadata) {
        const pinataMetadata = {
          name: metadata.name || 'Pocket Ally Recording',
          keyvalues: metadata.keyvalues || {}
        };
        formData.append('pinataMetadata', JSON.stringify(pinataMetadata));
      }

      const pinataOptions = {
        cidVersion: 1,
        customPinPolicy: {
          regions: [
            {
              id: 'FRA1',
              desiredReplicationCount: 1
            },
            {
              id: 'NYC1',
              desiredReplicationCount: 1
            }
          ]
        }
      };
      formData.append('pinataOptions', JSON.stringify(pinataOptions));

      const response = await axios.post(
        `${PINATA_BASE_URL}/pinning/pinFileToIPFS`,
        formData,
        {
          headers: {
            ...this.getHeaders(),
            'Content-Type': 'multipart/form-data',
          },
          maxContentLength: Infinity,
          maxBodyLength: Infinity,
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error uploading file to Pinata:', error);
      throw new Error('Failed to upload file to IPFS');
    }
  }

  /**
   * Upload JSON data to IPFS via Pinata
   */
  static async uploadJSON(
    jsonData: any,
    metadata?: PinataMetadata
  ): Promise<PinataUploadResponse> {
    try {
      const data = {
        pinataContent: jsonData,
        pinataMetadata: {
          name: metadata?.name || 'Pocket Ally Data',
          keyvalues: metadata?.keyvalues || {}
        },
        pinataOptions: {
          cidVersion: 1,
          customPinPolicy: {
            regions: [
              {
                id: 'FRA1',
                desiredReplicationCount: 1
              },
              {
                id: 'NYC1',
                desiredReplicationCount: 1
              }
            ]
          }
        }
      };

      const response = await axios.post(
        `${PINATA_BASE_URL}/pinning/pinJSONToIPFS`,
        data,
        {
          headers: {
            ...this.getHeaders(),
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error uploading JSON to Pinata:', error);
      throw new Error('Failed to upload JSON to IPFS');
    }
  }

  /**
   * Get file from IPFS
   */
  static getIPFSUrl(hash: string): string {
    return `https://gateway.pinata.cloud/ipfs/${hash}`;
  }

  /**
   * Test Pinata connection
   */
  static async testAuthentication(): Promise<boolean> {
    try {
      const response = await axios.get(
        `${PINATA_BASE_URL}/data/testAuthentication`,
        {
          headers: this.getHeaders(),
        }
      );

      return response.data.message === 'Congratulations! You are communicating with the Pinata API!';
    } catch (error) {
      console.error('Pinata authentication test failed:', error);
      return false;
    }
  }

  /**
   * Get pinned files list
   */
  static async getPinnedFiles(
    limit: number = 10,
    offset: number = 0
  ): Promise<any> {
    try {
      const response = await axios.get(
        `${PINATA_BASE_URL}/data/pinList`,
        {
          headers: this.getHeaders(),
          params: {
            pageLimit: limit,
            pageOffset: offset,
            status: 'pinned'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error getting pinned files:', error);
      throw new Error('Failed to get pinned files');
    }
  }

  /**
   * Unpin a file from IPFS
   */
  static async unpinFile(hash: string): Promise<boolean> {
    try {
      await axios.delete(
        `${PINATA_BASE_URL}/pinning/unpin/${hash}`,
        {
          headers: this.getHeaders(),
        }
      );

      return true;
    } catch (error) {
      console.error('Error unpinning file:', error);
      return false;
    }
  }

  /**
   * Upload interaction recording with metadata
   */
  static async uploadInteractionRecording(
    file: File | Blob,
    userId: string,
    location: string,
    timestamp: string
  ): Promise<PinataUploadResponse> {
    const metadata: PinataMetadata = {
      name: `Interaction Recording - ${timestamp}`,
      keyvalues: {
        userId,
        location,
        timestamp,
        type: 'interaction_recording',
        app: 'pocket_ally'
      }
    };

    return this.uploadFile(file, metadata);
  }

  /**
   * Upload shareable card data
   */
  static async uploadShareableCard(
    cardData: any,
    userId: string
  ): Promise<PinataUploadResponse> {
    const metadata: PinataMetadata = {
      name: `Shareable Card - ${cardData.title}`,
      keyvalues: {
        userId,
        title: cardData.title,
        state: cardData.state,
        category: cardData.category,
        type: 'shareable_card',
        app: 'pocket_ally'
      }
    };

    return this.uploadJSON(cardData, metadata);
  }
}

export default PinataService;
