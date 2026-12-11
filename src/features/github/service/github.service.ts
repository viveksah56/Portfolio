import axios from 'axios';
import type { GithubProfile } from '../github.types';

const http = axios.create({
  baseURL: '/api',
  timeout: 15000,
});

export const githubService = {
  async getProfile(signal?: AbortSignal) {
    const { data } = await http.get<GithubProfile>('/github', { signal });
    return data;
  },
};