export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;
export const GOOGLE_FLOW_MAX_AGE = 300;

export const AUTH_NOTICES = {
  "logged-in": "เข้าสู่ระบบเรียบร้อยแล้ว",
  "logged-out": "ออกจากระบบเรียบร้อยแล้ว",
  registered: "สมัครสมาชิกเรียบร้อยแล้ว กรุณาเข้าสู่ระบบด้วยอีเมลและรหัสผ่าน",
  "google-failed": "เข้าสู่ระบบด้วย Google ไม่สำเร็จ กรุณาลองอีกครั้ง",
  "logout-failed": "ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง",
} as const;

export const AUTH_MESSAGES = {
  name: {
    required: "กรุณากรอกชื่อ",
    min: "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร",
    max: "ชื่อต้องไม่เกิน 100 ตัวอักษร",
    invalid: "ชื่อต้องไม่มีอักขระควบคุม",
  },
  email: {
    required: "กรุณากรอกอีเมล",
    invalid: "รูปแบบอีเมลไม่ถูกต้อง",
    max: "อีเมลต้องไม่เกิน 254 ตัวอักษร",
  },
  password: {
    required: "กรุณากรอกรหัสผ่าน",
    min: `รหัสผ่านต้องมีอย่างน้อย ${PASSWORD_MIN_LENGTH} ตัวอักษร`,
    max: `รหัสผ่านต้องไม่เกิน ${PASSWORD_MAX_LENGTH} ตัวอักษร`,
    accountIdentifier: "กรุณาใช้รหัสผ่านที่ต่างจากชื่อและอีเมลของคุณ",
  },
  confirmPassword: {
    required: "กรุณายืนยันรหัสผ่าน",
    mismatch: "รหัสผ่านไม่ตรงกัน",
  },
  submit: {
    unavailable: "ระบบบัญชียังไม่พร้อมใช้งาน กรุณาลองอีกครั้งภายหลัง",
    rateLimited: "ส่งคำขอบ่อยเกินไป กรุณารอสักครู่แล้วลองอีกครั้ง",
    loginFailed: "เข้าสู่ระบบไม่สำเร็จ กรุณาตรวจสอบอีเมลและรหัสผ่าน",
    registerFailed: "สมัครสมาชิกไม่สำเร็จ กรุณาตรวจสอบข้อมูลแล้วลองอีกครั้ง",
    emailAlreadyExists: "อีเมลนี้ถูกใช้งานแล้ว",
  },
} as const;
