import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(email: string, pass: string) {
    // Simple mock auth for testing
    if (email === "admin@adgov.com" && pass === "pass123") {
      const payload = { sub: "user-001", email, role: "admin" };
      return {
        access_token: this.jwtService.sign(payload),
      };
    }
    throw new UnauthorizedException("Invalid credentials");
  }
}
