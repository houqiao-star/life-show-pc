import { register } from '@/services/login';
import type { UserRegisterParams } from './index';

export async function fakeRegister(params: UserRegisterParams) {
  return register({
    email: params.mail,
    password: params.password,
  });
}
