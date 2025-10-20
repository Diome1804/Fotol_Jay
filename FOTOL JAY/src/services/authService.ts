import bcrypt from 'bcrypt';
import { prisma } from '../index';
import { userSchema, loginSchema } from '../utils/validation';

export class AuthService {
  static async register(data: any) {
    const validated = userSchema.parse(data);
    const existingUser = await prisma.user.findUnique({ where: { email: validated.email } });
    if (existingUser) throw new Error('User already exists');
    const hashedPassword = validated.password ? await bcrypt.hash(validated.password, 10) : null;
    return prisma.user.create({
      data: {
        ...validated,
        password: hashedPassword,
      },
    });
  }

  static async login(email: string, password: string) {
    const validated = loginSchema.parse({ email, password });
    const user = await prisma.user.findUnique({ where: { email: validated.email } });
    if (!user || !user.password || !(await bcrypt.compare(validated.password, user.password))) {
      throw new Error('Invalid credentials');
    }
    return user;
  }

  static async findOrCreateGoogleUser(profile: any) {
    let user = await prisma.user.findUnique({ where: { googleId: profile.id } });
    if (!user) {
      user = await prisma.user.create({
        data: {
          name: profile.displayName,
          email: profile.emails[0].value,
          googleId: profile.id,
        },
      });
    }
    return user;
  }
}
