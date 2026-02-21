import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { Role, UserStatus } from "../../generated/prisma/enums";
import ms from "ms";
import { en } from "zod/locales";
import { envVars } from "../config/env";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "postgresql", ...etc
  }),

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: Role.PATIENT,
      },

      status: {
        type: "string",
        required: true,
        defaultValue: UserStatus.ACTIVE,
      },

      needPasswordChange: {
        type: "boolean",
        required: true,
        defaultValue: false,
      },

      isDeleted: {
        type: "boolean",
        required: true,
        defaultValue: false,
      },

      DeletedAt: {
        type: "date",
        required: false,
        defaultValue: null,
      },
    },
  },

  // session : {
  //     expiresIn : Number(ms((envVars.BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN))),
  //     updateAge : Number(ms(Number(envVars.BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN))),
  //     cookieCache : {
  //         enabled : true,
  //         maxAge : Number(ms(Number(envVars.BETTER_AUTH_ACCESS_TOKEN_EXPIRES_IN)))
  //     }
  // }

  session: {
    expiresIn: 60 * 60 * 24, // 1 day in seconds
    updateAge: 60 * 60 * 24, // 1 day in seconds
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24, // 1 day in seconds
    },
  },
});
