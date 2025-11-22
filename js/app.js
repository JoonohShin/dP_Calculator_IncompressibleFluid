// PE 관 압력손실 계산용 스크립트
// 사용 식:
// Q = 4.03e-5 * d^2.65 * H^0.54
// Q [L/s], d [mm], H [m/100m]
// 목표: Q, d 입력 → 100m당 압력손실 ΔP [MPa]

// 상수 정의
const K = 4.03e-5;          // 계수
const EXP_D = 2.65;         // 지름 지수
const EXP_H = 0.54;         // 수두 지수
const INV_EXP_H = 1 / EXP_H; // 약 1.851851...
const METER_HEAD_TO_MPA = 0.00980665; // 1 m 수두 → 0.00980665 MPa

document.addEventListener("DOMContentLoaded", () => {
    const diameterInput = document.getElementById("diameter");
    const flowInput = document.getElementById("flow");
    const calcBtn = document.getElementById("calc-btn");
    const resultBox = document.getElementById("result");

    calcBtn.addEventListener("click", () => {
        // 입력값 읽기
        const d = parseFloat(diameterInput.value);
        const Q = parseFloat(flowInput.value);

        // 입력값 검증
        if (isNaN(d) || isNaN(Q) || d <= 0 || Q <= 0) {
            resultBox.innerHTML = "<span class='error'>유효한 d(mm)와 Q(L/s)를 입력해주세요.</span>";
            return;
        }

        // 1) H 계산 (m/100m)
        // H = ( Q / (K * d^2.65) )^(1/0.54)
        const base = Q / (K * Math.pow(d, EXP_D));

        // base가 0 이하이면 계산 불가 방지
        if (base <= 0) {
            resultBox.innerHTML = "<span class='error'>수식 계산 중 오류가 발생했습니다. 입력값을 다시 확인해주세요.</span>";
            return;
        }

        const H = Math.pow(base, INV_EXP_H); // [m/100m]

        // 2) 100m 당 압력손실 ΔP (MPa)
        // ΔP_100m[MPa] = 0.00980665 * H
        const deltaP_MPa = METER_HEAD_TO_MPA * H;

        // 보기 좋게 반올림 (필요에 따라 자리수 조정 가능)
        const H_display = H.toFixed(3);
        const deltaP_display = deltaP_MPa.toFixed(5);

        // 결과 출력
        resultBox.innerHTML =
            "계산 결과\n" +
            "-------------------------\n" +
            `수두손실 H (100 m 당): ${H_display} m/100m\n` +
            `압력손실 ΔP (100 m 당): ` +
            `<span class="result-highlight">${deltaP_display} MPa</span>`;
    });
});
