import { api } from '@/lib/axios';
import type { SuccessResponse } from '@/types/api';
import type { User } from './users.type';

const BASE_URL = '/users';

export const getUsers = () =>
  api.get<SuccessResponse<User[]>>(BASE_URL).then((res) => res.data.data);
