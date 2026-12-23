export const PASSWORD_MIN_LENGTH = 15;
export const PASSWORD_MAX_LENGTH = 128;
export const GOOGLE_FLOW_MAX_AGE = 300;

export const AUTH_NOTICES = {
  registered: "สมัครสมาชิกสำเร็จแล้ว เข้าสู่ระบบด้วยอีเมลและรหัสผ่านของคุณ",
  "google-failed": "เข้าสู่ระบบด้วย Google ไม่สำเร็จ กรุณาลองอีกครั้ง",
  "logout-failed": "ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง",
} as const;
