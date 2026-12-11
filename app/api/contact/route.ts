import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(v: unknown) {
    return String(v ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function oneLine(v: unknown, max = 200) {
    return String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isEmpty(v: unknown) {
    return !v || String(v).trim() === "";
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // 1) honeypot (봇이면 성공처럼 처리하고 종료)
        if (body.company_site) return NextResponse.json({ ok: true });

        // 2) server-side validation
        const required = ["category", "name", "email", "phone", "message"];
        for (const k of required) {
            if (isEmpty(body?.[k])) {
                return NextResponse.json(
                    { ok: false, message: "필수 항목을 입력해 주세요." },
                    { status: 400 }
                );
            }
        }

        // 2-1) 형식/길이 검증
        if (!EMAIL_RE.test(String(body.email).trim())) {
            return NextResponse.json(
                { ok: false, message: "이메일 형식을 확인해 주세요." },
                { status: 400 }
            );
        }
        if (String(body.message).length > 5000) {
            return NextResponse.json(
                { ok: false, message: "문의 내용은 5,000자 이내로 입력해 주세요." },
                { status: 400 }
            );
        }

        // 3) hCaptcha verify (Resend 전에!)
        const token = body.hcaptchaToken;
        if (!token) {
            return NextResponse.json(
                { ok: false, message: "캡차 인증이 필요합니다." },
                { status: 400 }
            );
        }

        const secret = process.env.HCAPTCHA_SECRET_KEY;
        if (!secret) {
            return NextResponse.json(
                { ok: false, message: "캡차 설정이 누락되었습니다." },
                { status: 500 }
            );
        }

        const verifyRes = await fetch("https://hcaptcha.com/siteverify", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ secret, response: token }),
        });

        const verifyData = (await verifyRes.json()) as { success: boolean };
        if (!verifyData.success) {
            return NextResponse.json(
                { ok: false, message: "캡차 인증에 실패했습니다." },
                { status: 403 }
            );
        }

        // 4) Resend send
        const to = process.env.CONTACT_TO_EMAIL;
        const from = process.env.CONTACT_FROM_EMAIL;

        if (!process.env.RESEND_API_KEY || !to || !from) {
            return NextResponse.json(
                { ok: false, message: "메일 설정이 누락되었습니다." },
                { status: 500 }
            );
        }

        const subject = `[이원테크 문의] ${oneLine(body.category, 50)} / ${oneLine(body.name, 50)}`;

        const html = `
      <div style="font-family:Arial,sans-serif; line-height:1.6">
        <h2>이원테크 문의 접수</h2>
        <p><b>분류</b>: ${escapeHtml(body.category)}</p>
        <p><b>성함</b>: ${escapeHtml(body.name)}</p>
        <p><b>이메일</b>: ${escapeHtml(body.email)}</p>
        <p><b>회사명</b>: ${escapeHtml(body.company || "-")}</p>
        <p><b>연락처</b>: ${escapeHtml(body.phone)}</p>
        <hr/>
        <p><b>문의내용</b></p>
        <pre style="white-space:pre-wrap">${escapeHtml(body.message)}</pre>
      </div>
    `;

        const { error } = await resend.emails.send({
            from,
            to,
            subject,
            html,
            replyTo: String(body.email).trim(),
        });

        if (error) {
            return NextResponse.json(
                { ok: false, message: "메일 전송 실패. 잠시 후 다시 시도해주세요." },
                { status: 500 }
            );
        }

        return NextResponse.json({ ok: true });
    } catch {
        return NextResponse.json(
            { ok: false, message: "서버 오류. 잠시 후 다시 시도해주세요." },
            { status: 500 }
        );
    }
}