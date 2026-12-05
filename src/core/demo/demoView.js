/**
 * MediLink Interactive Architecture Verification Dashboard View
 * Giao diện trực quan, rõ ràng, màu sắc tự nhiên chuẩn Y tế (Clean Medical UI)
 * Tập trung điều hành và kiểm thử các tính năng cốt lõi của nền tảng MediLink
 */

function renderDashboardHtml() {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MediLink Healthcare - Bảng Điều Khiển & Kiểm Định Kiến Trúc</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --card-border: #e2e8f0;
      --text: #0f172a;
      --text-muted: #64748b;
      --primary: #0284c7;
      --primary-hover: #0369a1;
      --primary-light: #e0f2fe;
      --success: #16a34a;
      --success-bg: #f0fdf4;
      --success-border: #86efac;
      --danger: #dc2626;
      --danger-bg: #fef2f2;
      --danger-border: #fca5a5;
      --warning: #d97706;
      --warning-bg: #fffbeb;
      --warning-border: #fcd34d;
      --code-bg: #0f172a;
      --code-text: #e2e8f0;
      --radius: 10px;
      --shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 24px;
      font-size: 15px;
    }

    /* Header */
    header {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius);
      padding: 20px 28px;
      box-shadow: var(--shadow);
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }

    .brand-area {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .brand-icon {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, #0284c7, #0ea5e9);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 24px;
      font-weight: 800;
      box-shadow: 0 4px 10px rgba(2, 132, 199, 0.25);
    }

    .brand-title h1 {
      font-size: 22px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.3px;
    }

    .brand-title .subtitle {
      font-size: 13px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .system-status-pills {
      display: flex;
      gap: 12px;
      align-items: center;
      flex-wrap: wrap;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 600;
      background: #f1f5f9;
      border: 1px solid var(--card-border);
      color: #334155;
    }

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      display: inline-block;
    }
    .dot-green { background-color: var(--success); }
    .dot-red { background-color: var(--danger); }
    .dot-yellow { background-color: var(--warning); }

    /* Navigation Tabs */
    .nav-tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 24px;
      overflow-x: auto;
      padding-bottom: 4px;
    }

    .nav-tab-btn {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      color: #475569;
      padding: 12px 20px;
      font-size: 14px;
      font-weight: 700;
      border-radius: var(--radius);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
      box-shadow: 0 1px 2px rgba(0,0,0,0.03);
      white-space: nowrap;
    }

    .nav-tab-btn:hover {
      background: #f8fafc;
      color: var(--primary);
      border-color: #cbd5e1;
    }

    .nav-tab-btn.active {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
      box-shadow: 0 3px 8px rgba(2, 132, 199, 0.25);
    }

    /* Panel layout */
    .tab-panel {
      display: none;
    }
    .tab-panel.active {
      display: block;
      animation: fadeIn 0.2s ease-in;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    @media (max-width: 1024px) {
      .grid-2 { grid-template-columns: 1fr; }
    }

    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }
    @media (max-width: 900px) {
      .grid-3 { grid-template-columns: 1fr; }
    }

    .grid-4 {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      margin-bottom: 24px;
    }
    @media (max-width: 1100px) {
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 600px) {
      .grid-4 { grid-template-columns: 1fr; }
    }

    /* Cards */
    .card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: var(--radius);
      padding: 24px;
      box-shadow: var(--shadow);
      margin-bottom: 20px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f1f5f9;
    }

    .card-title {
      font-size: 17px;
      font-weight: 700;
      color: #0f172a;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .badge-driver {
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      background: #e0f2fe;
      color: #0369a1;
      border: 1px solid #bae6fd;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    .card-desc {
      font-size: 14px;
      color: #475569;
      margin-bottom: 20px;
      line-height: 1.6;
    }

    /* Big Metric Boxes */
    .metric-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 20px;
      text-align: center;
      transition: all 0.2s;
    }
    .metric-box:hover {
      border-color: #cbd5e1;
      box-shadow: 0 4px 10px rgba(0,0,0,0.04);
    }
    .metric-value {
      font-size: 32px;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.2;
    }
    .metric-label {
      font-size: 13px;
      font-weight: 600;
      color: #64748b;
      margin-top: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    /* Buttons */
    .btn-group {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .btn {
      padding: 12px 20px;
      font-size: 14px;
      font-weight: 700;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.15s ease-in-out;
    }

    .btn-primary {
      background: var(--primary);
      color: white;
      box-shadow: 0 2px 4px rgba(2, 132, 199, 0.2);
    }
    .btn-primary:hover {
      background: var(--primary-hover);
    }

    .btn-secondary {
      background: #f1f5f9;
      color: #334155;
      border: 1px solid #cbd5e1;
    }
    .btn-secondary:hover {
      background: #e2e8f0;
    }

    .btn-success {
      background: var(--success);
      color: white;
    }
    .btn-success:hover {
      background: #15803d;
    }

    .btn-danger {
      background: var(--danger);
      color: white;
    }
    .btn-danger:hover {
      background: #b91c1c;
    }

    /* Form Controls */
    .form-group {
      margin-bottom: 16px;
    }
    .form-label {
      display: block;
      font-size: 13px;
      font-weight: 700;
      color: #334155;
      margin-bottom: 6px;
    }
    .form-control {
      width: 100%;
      padding: 10px 14px;
      font-size: 14px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      background: #ffffff;
      color: #0f172a;
      transition: border-color 0.15s;
    }
    .form-control:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
    }

    /* Alert Boxes */
    .alert {
      padding: 14px 18px;
      border-radius: 8px;
      font-size: 14px;
      margin-bottom: 18px;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      line-height: 1.5;
    }
    .alert-success {
      background: var(--success-bg);
      border: 1px solid var(--success-border);
      color: #166534;
    }
    .alert-danger {
      background: var(--danger-bg);
      border: 1px solid var(--danger-border);
      color: #991b1b;
    }
    .alert-warning {
      background: var(--warning-bg);
      border: 1px solid var(--warning-border);
      color: #92400e;
    }
    .alert-info {
      background: #f0f9ff;
      border: 1px solid #bae6fd;
      color: #0369a1;
    }

    /* Code & JSON Result Box */
    .code-box {
      background: var(--code-bg);
      color: var(--code-text);
      border-radius: 8px;
      padding: 16px;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 13px;
      line-height: 1.5;
      max-height: 280px;
      overflow-y: auto;
      white-space: pre-wrap;
      word-break: break-all;
      border: 1px solid #334155;
    }

    /* Tables */
    .table-container {
      overflow-x: auto;
      border: 1px solid var(--card-border);
      border-radius: 8px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    th {
      background: #f8fafc;
      color: #475569;
      font-weight: 700;
      text-align: left;
      padding: 12px 16px;
      border-bottom: 1px solid var(--card-border);
    }
    td {
      padding: 12px 16px;
      border-bottom: 1px solid #f1f5f9;
      color: #1e293b;
    }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #f8fafc; }

    /* Explanation Note Box */
    .arch-note {
      background: #f8fafc;
      border-left: 4px solid var(--primary);
      padding: 12px 16px;
      border-radius: 0 8px 8px 0;
      font-size: 13px;
      color: #475569;
      margin-top: 14px;
    }
    .arch-note b { color: #0f172a; }
  </style>
</head>
<body>

  <!-- HEADER -->
  <header>
    <div class="brand-area">
      <div class="brand-icon">M</div>
      <div class="brand-title">
        <h1>MediLink Platform - Bảng Điều Khiển & Giám Sát Vận Hành</h1>
        <div class="subtitle">
          Hệ Thống Đặt Lịch Khám & Liên Thông Hồ Sơ Sức Khỏe Điện Tử (EHR) Chuỗi 12 Phòng Khám
        </div>
      </div>
    </div>

    <div class="system-status-pills">
      <div class="pill">
        <span class="dot dot-green" id="dot-core"></span>
        <span>Máy Chủ Chính: <b id="lbl-port">Cổng 3000</b></span>
      </div>
      <div class="pill">
        <span class="dot dot-green" id="dot-lock"></span>
        <span id="txt-lock">Khóa Đặt Lịch: <b>Hoạt Động</b></span>
      </div>
      <div class="pill">
        <span class="dot dot-green" id="dot-audit"></span>
        <span id="txt-audit">Sổ Nhật Ký: <b>An Toàn</b></span>
      </div>
      <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;" onclick="resetAllState()">
        🔄 Reset Trạng Thái
      </button>
    </div>
  </header>

  <!-- NAVIGATION TABS -->
  <div class="nav-tabs">
    <button class="nav-tab-btn active" onclick="switchTab('tab-overview')">
      📊 1. Tổng Quan Vận Hành Chuỗi
    </button>
    <button class="nav-tab-btn" onclick="switchTab('tab-concurrency')">
      ⚡ 2. Đặt Lịch & Chống Đặt Trùng
    </button>
    <button class="nav-tab-btn" onclick="switchTab('tab-security')">
      🛡️ 3. Bảo Mật Bệnh Án & Phân Quyền
    </button>
    <button class="nav-tab-btn" onclick="switchTab('tab-circuit')">
      🔌 4. Kết Nối Phòng Khám & Tự Ngắt Lỗi
    </button>
    <button class="nav-tab-btn" onclick="switchTab('tab-audit')">
      📜 5. Sổ Nhật Ký Chống Sửa Trộm
    </button>
  </div>

  <!-- ==================== TAB 1: EXECUTIVE OVERVIEW ==================== -->
  <div id="tab-overview" class="tab-panel active">
    <!-- 4 High-level KPI Cards -->
    <div class="grid-4">
      <div class="card metric-box">
        <div class="metric-value" style="color: var(--primary);" id="ov-clinics">12</div>
        <div class="metric-label">Tổng Cơ Sở Phòng Khám</div>
      </div>
      <div class="card metric-box">
        <div class="metric-value" style="color: var(--success);" id="ov-bookings">0</div>
        <div class="metric-label">Lịch Hẹn Xác Nhận</div>
      </div>
      <div class="card metric-box">
        <div class="metric-value" style="color: #0d9488;" id="ov-double-booking">0.00%</div>
        <div class="metric-label">Tỷ Lệ Trùng Lịch</div>
      </div>
      <div class="card metric-box">
        <div class="metric-value" style="color: #6366f1;" id="ov-outbox">0</div>
        <div class="metric-label">Đơn Chờ Gửi Bù</div>
      </div>
    </div>

    <!-- 3 Facility Cards -->
    <div class="grid-3">
      <!-- Cơ sở Đà Nẵng -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🏥 Cụm Phòng Khám Đà Nẵng</span>
          </div>
        </div>
        <p class="card-desc">
          Chuỗi gồm <b>5 phòng khám</b> tại TP. Đà Nẵng.
        </p>
        <div style="font-size: 13px; line-height: 1.8;">
          <div>• Trạng thái Circuit Breaker: <b id="cb-danang-status" style="color: var(--success);">CLOSED (Bình thường)</b></div>
          <div>• Số lượt khám đã đồng bộ: <b id="cnt-danang">0</b></div>
        </div>
      </div>

      <!-- Cơ sở Huế -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🏥 Cụm Phòng Khám Huế</span>
          </div>
        </div>
        <p class="card-desc">
          Chuỗi gồm <b>4 phòng khám</b> tại TP. Huế.
        </p>
        <div style="font-size: 13px; line-height: 1.8;">
          <div>• Trạng thái Circuit Breaker: <b id="cb-hue-status" style="color: var(--success);">CLOSED (Bình thường)</b></div>
          <div>• Cơ chế bảo vệ: <b>Circuit Breaker + Outbox Fallback</b></div>
        </div>
      </div>

      <!-- Cơ sở Quảng Nam -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🏥 Cụm Phòng Khám Quảng Nam cũ (TP. Đà Nẵng)</span>
          </div>
        </div>
        <p class="card-desc">
          Chuỗi gồm <b>3 phòng khám</b> tại TP. Đà Nẵng (khu vực Quảng Nam cũ).
        </p>
        <div style="font-size: 13px; line-height: 1.8;">
          <div>• Trạng thái Circuit Breaker: <b id="cb-quangnam-status" style="color: var(--success);">CLOSED (Bình thường)</b></div>
          <div>• Chuẩn hóa: <b>Chuyển đổi sang HL7 FHIR R4</b></div>
        </div>
      </div>
    </div>

    <!-- Core Subsystems Status & Architecture Stack -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">
          <span>🌐 Trạng Thái Các Bộ Phận Chính</span>
        </div>
        <span class="badge-driver" style="background: #e0f2fe; color: #0284c7;">Hệ Thống Sẵn Sàng</span>
      </div>
      <div class="grid-4" style="margin-bottom: 0;">
        <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="font-weight: 700; color: #0f172a;">⚡ Đặt Lịch & Chống Trùng</div>
          <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 2px;">Bộ Kiểm Soát Đặt Trùng</div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Khóa tạm trên bộ nhớ kết hợp ràng buộc duy nhất ở cơ sở dữ liệu giúp chống trùng lịch 100%.</div>
        </div>
        <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="font-weight: 700; color: #0f172a;">🛡️ Bảo Mật & Quyền Riêng Tư</div>
          <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 2px;">Kiểm Tra Quyền & Đồng Ý</div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Phân quyền theo đúng cơ sở, bắt buộc có sự đồng ý của người bệnh, che chẩn đoán với lễ tân và mã hóa dữ liệu.</div>
        </div>
        <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="font-weight: 700; color: #0f172a;">🔌 Tích Hợp Đa Cơ Sở</div>
          <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 2px;">Kết Nối Đa Cơ Sở & Tự Ngắt</div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Lớp phiên dịch chung chuẩn y tế, tự động ngắt kết nối khi 1 cơ sở mất mạng và lưu đơn chờ gửi bù sau.</div>
        </div>
        <div style="background: #f8fafc; padding: 14px; border-radius: 8px; border: 1px solid #e2e8f0;">
          <div style="font-weight: 700; color: #0f172a;">📜 Sổ Cái Kiểm Toán</div>
          <div style="font-size: 12px; color: var(--primary); font-weight: 600; margin-top: 2px;">Sổ Nhật Ký Chống Sửa</div>
          <div style="font-size: 12px; color: #64748b; margin-top: 4px;">Sổ nhật ký chỉ được ghi thêm, có chữ ký kiểm tra liên hoàn giúp phát hiện ngay nếu có người sửa trộm.</div>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== TAB 2: CONCURRENCY & DOUBLE-BOOKING ==================== -->
  <div id="tab-concurrency" class="tab-panel">
    <div class="grid-2">
      <!-- Left: Simulation Controls -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>⚡ Thử Nghiệm Nhiều Người Đặt Cùng Lúc</span>
          </div>
          <span class="badge-driver">Chống Đặt Trùng 2 Lớp</span>
        </div>
        <p class="card-desc">
          Mô phỏng trường hợp <b>nhiều bệnh nhân cùng bấm đặt chỗ vào đúng 1 khung giờ</b> của Bác sĩ Lê Viết Dũng lúc 08:00 sáng. Kiến trúc phòng vệ 2 lớp:
          <b>Khóa tạm trên bộ nhớ RAM</b> (lớp 1) và <b>Ràng buộc duy nhất trong cơ sở dữ liệu</b> (lớp 2) giúp loại bỏ hoàn toàn tình trạng đặt trùng lịch (0.00%).
        </p>

        <div class="form-group">
          <label class="form-label">Khung giờ thử nghiệm</label>
          <input type="text" class="form-control" id="slot-time-input" value="2026-11-20 08:00" readonly>
        </div>

        <div class="btn-group">
          <button class="btn btn-primary" onclick="runRaceTwoUsers()">
            ⚡ 2 Bệnh Nhân Đặt Cùng Lúc (+2ms)
          </button>
          <button class="btn btn-secondary" onclick="runStressRace(50)">
            🔥 Thử 50 Người Đặt Cùng Lúc
          </button>
          <button class="btn btn-secondary" onclick="resetSlotOnly()">
            🔄 Reset Khung Giờ
          </button>
        </div>

        <div id="concurrency-alert"></div>

        <div class="arch-note">
          <b>Điểm quan trọng:</b> Khi đông người đặt cùng lúc, các yêu cầu đến sau bị từ chối ngay trên bộ nhớ RAM chỉ trong ~2ms, không làm nghẽn cơ sở dữ liệu.
        </div>
      </div>

      <!-- Right: Telemetry & Metrics -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>📊 Kết Quả Đo Thực Tế</span>
          </div>
          <span class="badge-driver">Số Liệu Thật</span>
        </div>

        <div class="grid-4" style="margin-bottom: 16px;">
          <div class="metric-box">
            <div class="metric-value" id="stat-race-total">0</div>
            <div class="metric-label">Tổng Số Lượt</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--success);" id="stat-race-success">0</div>
            <div class="metric-label">Thành Công (201)</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--danger);" id="stat-race-conflict">0</div>
            <div class="metric-label">Từ Chối (409)</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--primary);" id="stat-race-rate">0.00%</div>
            <div class="metric-label">Tỷ Lệ Trùng</div>
          </div>
        </div>

        <label class="form-label">Chi tiết kết quả trả về từ máy chủ</label>
        <div class="code-box" id="concurrency-logs">// Nhấn nút bên trái để bắt đầu mô phỏng luồng tranh chấp...</div>
      </div>
    </div>
  </div>

  <!-- ==================== TAB 3: SECURITY, ABAC & PATIENT CONSENT ==================== -->
  <div id="tab-security" class="tab-panel">
    <div class="grid-2">
      <!-- Left: Role & Context Simulation -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🛡️ Kiểm Soát Quyền Xem Bệnh Án</span>
          </div>
          <span class="badge-driver">Bảo Mật Dữ Liệu Y Tế</span>
        </div>
        <p class="card-desc">
          Hồ sơ bệnh án là <b>dữ liệu cá nhân nhạy cảm</b>. Hệ thống kiểm tra 2 lớp: <b>vai trò công việc</b> (bác sĩ, lễ tân) kết hợp <b>đúng cơ sở làm việc</b> và <b>sự đồng ý của người bệnh</b>.
        </p>

        <div class="form-group">
          <label class="form-label">Chọn danh tính tài khoản đang thực hiện thao tác</label>
          <select class="form-control" id="sec-user-select" onchange="updateSecRoleDescription()">
            <option value="staff_dn">Lễ tân Đà Nẵng</option>
            <option value="doc_dn">Bác sĩ Đà Nẵng</option>
            <option value="pat_02">Bệnh nhân Trần Thị Bình</option>
          </select>
        </div>

        <div class="form-group">
          <label class="form-label">Hồ sơ bệnh án mục tiêu</label>
          <input type="text" class="form-control" id="sec-record-id" value="REC-HUE-5544" readonly>
          <small style="color: #64748b;">(Hồ sơ thuộc Bệnh nhân Trần Thị Bình khám tại Cơ sở Huế)</small>
        </div>

        <div class="btn-group">
          <button class="btn btn-primary" onclick="fetchMedicalRecord()">
            🔍 Thử Xem Hồ Sơ Bệnh Án
          </button>
          <button class="btn btn-secondary" id="btn-toggle-consent" onclick="toggleConsent()">
            📝 Cấp Quyền Đồng Ý Chia Sẻ Hồ Sơ
          </button>
        </div>

        <div id="security-alert"></div>

        <div class="arch-note">
          <b>Quy định pháp lý:</b> Nếu người bệnh chưa đồng ý, bác sĩ ở cơ sở khác vẫn bị chặn (lỗi 403). Hồ sơ lưu trên đĩa đều được mã hóa, chỉ giải mã tạm trên bộ nhớ khi hợp lệ.
        </div>
      </div>

      <!-- Right: Decryption & Lab Storage View -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🔐 Kết Quả Kiểm Tra Quyền & Giải Mã Bệnh Án</span>
          </div>
          <span class="badge-driver">Mã Hóa & Link Tải Tạm</span>
        </div>

        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="metric-box">
            <div class="metric-value" style="color: var(--primary);" id="sec-http-status">-</div>
            <div class="metric-label">Mã Phản Hồi</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: #6366f1;" id="sec-consent-status">Chưa Cấp</div>
            <div class="metric-label">Người Bệnh Đồng Ý</div>
          </div>
        </div>

        <label class="form-label">Thông tin Hồ sơ Bệnh án (hoặc Kết quả Kiểm tra Bảo mật)</label>
        <div id="sec-response-json" style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; color: #334155; font-size: 14px; line-height: 1.6; min-height: 180px;">
          <div style="text-align: center; color: #64748b; padding: 48px 16px;">
            📋 Nhấn nút <b>"Thử Xem Hồ Sơ Bệnh Án"</b> bên trái để kiểm tra phân quyền và xem thông tin bệnh án trực quan.
          </div>
        </div>

        <div id="sec-presigned-box" style="margin-top: 16px; display: none;">
          <label class="form-label">Tệp Kết Quả Xét Nghiệm PDF (Đường dẫn tạm hết hạn sau 120 giây)</label>
          <div class="alert alert-info" style="margin-bottom: 0;">
            <div>
              <b>Tải tệp an toàn:</b> Đường dẫn được sinh động kèm chữ ký số HMAC (tự hủy sau 120 giây):
              <div style="margin-top: 8px;">
                <a id="sec-presigned-link" href="#" target="_blank" class="btn btn-primary" style="display: inline-block; padding: 7px 14px; font-size: 13px; text-decoration: none;">📄 Mở / Tải Kết Quả Xét Nghiệm PDF</a>
              </div>
              <div style="margin-top: 6px;"><code id="sec-presigned-url" style="word-break: break-all; font-size: 11px; color: #475569;"></code></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== TAB 4: CIRCUIT BREAKER & OUTBOX RECOVERY ==================== -->
  <div id="tab-circuit" class="tab-panel">
    <div class="grid-2">
      <!-- Left: Chaos Controls -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🔌 Tự Ngắt Khi Mất Mạng & Lưu Đơn Chờ Gửi Bù</span>
          </div>
          <span class="badge-driver">Cô Lập Lỗi & Gửi Bù</span>
        </div>
        <p class="card-desc">
          Khi phần mềm phòng khám tại Huế mất kết nối, <b>hệ thống tự động ngắt mạch sang trạng thái [OPEN]</b> để không bị treo, đồng thời lưu lịch hẹn vào <b>hàng đợi chờ gửi bù</b> và vẫn phục vụ TP. Đà Nẵng bình thường.
        </p>

        <div class="btn-group">
          <button class="btn btn-danger" id="btn-toggle-chaos" onclick="toggleHueChaos()">
            💥 Giả Lập Cơ Sở Huế Mất Mạng
          </button>
          <button class="btn btn-primary" onclick="bookAppointmentAtHue()">
            📅 Đặt Lịch Khám Tại Cơ Sở Huế
          </button>
          <button class="btn btn-success" onclick="runOutboxWorkerReplay()">
            ⚡ Chạy Tiến Trình Gửi Bù Đơn Chờ
          </button>
        </div>

        <div id="circuit-alert"></div>

        <div class="arch-note">
          <b>Đảm bảo chạy liên tục (≥ 99,5%):</b> Sự cố ở một cơ sở được cô lập hoàn toàn, không làm ảnh hưởng các cơ sở khác.
        </div>
      </div>

      <!-- Right: Circuit Breakers Real-time Grid -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>📡 Giám Sát Kết Nối Các Cơ Sở</span>
          </div>
          <span class="badge-driver">Theo Dõi Hàng Đợi Chờ Bù</span>
        </div>

        <div class="grid-3" style="margin-bottom: 20px;">
          <div class="metric-box">
            <div class="metric-value" style="color: var(--success);" id="cb-danang-state">CLOSED</div>
            <div class="metric-label">Cụm Đà Nẵng</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--success);" id="cb-hue-state">CLOSED</div>
            <div class="metric-label">Cụm TP. Huế</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--success);" id="cb-quangnam-state">CLOSED</div>
            <div class="metric-label">Cụm Quảng Nam cũ</div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom: 16px;">
          <div class="metric-box">
            <div class="metric-value" style="color: #6366f1;" id="stat-outbox-count">0</div>
            <div class="metric-label">Đơn Đang Chờ Gửi Bù</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--primary);" id="stat-hue-synced">0</div>
            <div class="metric-label">Lịch Hẹn Đồng Bộ Tại Huế</div>
          </div>
        </div>

        <label class="form-label">Nhật ký ngắt kết nối và gửi bù đơn chờ</label>
        <div class="code-box" id="circuit-logs">// Sẵn sàng nhận lệnh điều khiển...</div>
      </div>
    </div>
  </div>

  <!-- ==================== TAB 5: AUDIT LOG & TAMPER DETECTION ==================== -->
  <div id="tab-audit" class="tab-panel">
    <div class="grid-2">
      <!-- Left: Audit Controls -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>📜 Sổ Nhật Ký Chống Sửa Trộm</span>
          </div>
          <span class="badge-driver">Chống Sửa Dữ Liệu</span>
        </div>
        <p class="card-desc">
          Sổ nhật ký theo dõi được bảo vệ 2 lớp: <b>cấm mọi lệnh sửa/xóa trong cơ sở dữ liệu</b> và <b>chữ ký kiểm tra liên hoàn giữa các dòng</b>. Dù người quản trị sửa lén trực tiếp trên ổ cứng, hệ thống vẫn phát hiện ngay.
        </p>

        <div class="btn-group">
          <button class="btn btn-primary" onclick="verifyAuditChain()">
            🔍 Kiểm Tra Toàn Vẹn Sổ Nhật Ký
          </button>
          <button class="btn btn-danger" onclick="simulateTamperAttack()">
            🚨 Giả Lập Sửa Trộm Dữ Liệu Nhật Ký
          </button>
          <button class="btn btn-secondary" onclick="restoreTamper()">
            🔄 Khôi Phục Bản Ghi Gốc
          </button>
        </div>

        <div id="audit-alert"></div>

        <div class="arch-note">
          <b>Không thể chối bỏ:</b> Mỗi dòng nhật ký được ký bằng khóa bí mật để riêng ngoài cơ sở dữ liệu và được kiểm tra tự động định kỳ.
        </div>
      </div>

      <!-- Right: Audit Verification Result -->
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🔍 Kết Quả Đối Soát Toàn Vẹn Khối Dữ Liệu</span>
          </div>
          <span class="badge-driver">Kiểm Tra Chữ Ký Số</span>
        </div>

        <div class="grid-3" style="margin-bottom: 16px;">
          <div class="metric-box">
            <div class="metric-value" style="color: var(--success);" id="audit-chain-status">HỢP LỆ</div>
            <div class="metric-label">Toàn Vẹn Chuỗi</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" id="audit-total-records">0</div>
            <div class="metric-label">Tổng Số Bản Ghi</div>
          </div>
          <div class="metric-box">
            <div class="metric-value" style="color: var(--primary);" id="audit-verify-ms">0.00ms</div>
            <div class="metric-label">Thời Gian Quét</div>
          </div>
        </div>

        <label class="form-label">Chi tiết đối soát từng bản ghi trong chuỗi băm</label>
        <div class="code-box" id="audit-verify-details">// Nhấn 'Kiểm Tra Toàn Vẹn Chuỗi Băm HMAC' để chạy thuật toán quét...</div>
      </div>
    </div>

    <!-- Bottom: Recent Audit Logs Table -->
    <div class="card">
      <div class="card-header">
        <div class="card-title">
          <span>📋 Danh Sách Nhật Ký Gần Nhất (Chỉ Được Ghi Thêm)</span>
        </div>
        <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 13px;" onclick="refreshAuditTable()">
          🔄 Làm Mới Bảng
        </button>
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Thời Điểm</th>
              <th>Đối Tượng (Actor)</th>
              <th>Hành Vi</th>
              <th>Tài Nguyên</th>
              <th>Mã Trả Về</th>
              <th>Prev Hash</th>
              <th>Current HMAC-SHA256 Hash</th>
            </tr>
          </thead>
          <tbody id="audit-table-body">
            <tr><td colspan="8" style="text-align: center; color: #94a3b8;">Đang tải danh sách nhật ký...</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <script>
    // ==================== STATE MANAGEMENT ====================
    let tokens = {};
    let hueChaosActive = false;

    async function init() {
      if (document.getElementById('lbl-port')) {
        document.getElementById('lbl-port').innerText = 'Port ' + (window.location.port || '3000');
      }
      await fetchTokens();
      await refreshSystemState();
      await refreshAuditTable();
      setInterval(refreshSystemState, 3000);
    }

    async function fetchTokens() {
      try {
        const res = await fetch('/api/demo/tokens');
        if (res.ok) {
          const body = await res.json();
          tokens = body.tokens || {};
        }
      } catch (e) {
        console.warn('Lỗi lấy token demo:', e);
      }
    }

    function switchTab(tabId) {
      document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));

      const btn = Array.from(document.querySelectorAll('.nav-tab-btn')).find(b => b.getAttribute('onclick').includes(tabId));
      if (btn) btn.classList.add('active');

      const panel = document.getElementById(tabId);
      if (panel) panel.classList.add('active');
    }

    async function refreshSystemState() {
      try {
        const res = await fetch('/api/demo/state');
        if (!res.ok) return;
        const json = await res.json();
        const data = json.data;

        // Executive overview metrics
        if (data.dashboard_stats) {
          const stats = data.dashboard_stats;
          document.getElementById('ov-bookings').innerText = stats.totalBookings || 0;
          if (stats.byFacility) {
            stats.byFacility.forEach(f => {
              if (f.id === 'FAC_DANANG') document.getElementById('cnt-danang').innerText = f.synced_count || 0;
            });
          }
        }
        document.getElementById('ov-outbox').innerText = data.pending_outbox_count || 0;
        document.getElementById('stat-outbox-count').innerText = data.pending_outbox_count || 0;

        // Circuit Breakers
        const circuits = data.circuits || {};
        updateCircuitBadge('danang', circuits.FAC_DANANG);
        updateCircuitBadge('hue', circuits.FAC_HUE);
        updateCircuitBadge('quangnam', circuits.FAC_QUANGNAM);

        // Audit check indicator
        const audit = data.audit_verification || {};
        const txtAudit = document.getElementById('txt-audit');
        const dotAudit = document.getElementById('dot-audit');
        if (audit.isValid) {
          txtAudit.innerHTML = 'Sổ Nhật Ký: <b>An Toàn</b>';
          dotAudit.className = 'dot dot-green';
        } else {
          txtAudit.innerHTML = 'Sổ Nhật Ký: <b style="color:var(--danger)">CẢNH BÁO BỊ SỬA</b>';
          dotAudit.className = 'dot dot-red';
        }

        // Lock mode
        document.getElementById('txt-lock').innerHTML = 'Khóa Đặt Lịch: <b>Hoạt Động</b>';

        // Consent status in tab 3
        const consentBadge = document.getElementById('sec-consent-status');
        const toggleBtn = document.getElementById('btn-toggle-consent');
        if (data.patient2_consent_danang) {
          consentBadge.innerText = 'ĐÃ CẤP QUYỀN';
          consentBadge.style.color = 'var(--success)';
          toggleBtn.innerText = '🚫 Thu Hồi Quyền Chia Sẻ';
          toggleBtn.className = 'btn btn-secondary';
        } else {
          consentBadge.innerText = 'CHƯA CẤP';
          consentBadge.style.color = '#64748b';
          toggleBtn.innerText = '📝 Cấp Quyền Đồng Ý Chia Sẻ';
          toggleBtn.className = 'btn btn-primary';
        }
      } catch (e) {
        console.warn('Lỗi refresh state:', e);
      }
    }

    function updateCircuitBadge(id, state) {
      const elText = document.getElementById('cb-' + id + '-status');
      const elCard = document.getElementById('cb-' + id + '-state');
      const st = state ? state.state : 'CLOSED';

      if (elText) {
        elText.innerText = st + (st === 'CLOSED' ? ' (Bình thường)' : ' (Đang ngắt mạch)');
        elText.style.color = st === 'CLOSED' ? 'var(--success)' : 'var(--danger)';
      }
      if (elCard) {
        elCard.innerText = st;
        elCard.style.color = st === 'CLOSED' ? 'var(--success)' : 'var(--danger)';
      }
    }

    // ==================== TAB 2: CONCURRENCY RACE ====================
    async function runRaceTwoUsers() {
      const logs = document.getElementById('concurrency-logs');
      const alert = document.getElementById('concurrency-alert');
      logs.innerText = 'Đang bắn 2 request đồng thời từ Bệnh nhân A và Bệnh nhân B...';
      alert.innerHTML = '';

      try {
        const res = await fetch('/api/demo/race-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ count: 2, slot_time: '2026-11-20 08:00' })
        });
        const body = await res.json();
        updateRaceStats(body.stats);
        logs.innerText = JSON.stringify(body, null, 2);

        if (body.stats.success === 1 && body.stats.conflicts === 1) {
          alert.innerHTML = '<div class="alert alert-success">✅ <b>Kiểm định thành công tuyệt đối:</b> 1 Bệnh nhân đặt thành công (201 Created), 1 Bệnh nhân nhận lỗi (409 Conflict - Fast-fail). Tỷ lệ trùng lịch: <b>0.00%</b>!</div>';
        } else {
          alert.innerHTML = '<div class="alert alert-warning">⚠️ <b>Kết quả:</b> ' + body.stats.success + ' thành công, ' + body.stats.conflicts + ' xung đột.</div>';
        }
      } catch (e) {
        logs.innerText = 'Lỗi gửi request: ' + e.message;
      }
    }

    async function runStressRace(count) {
      const logs = document.getElementById('concurrency-logs');
      const alert = document.getElementById('concurrency-alert');
      logs.innerText = 'Đang bắn ' + count + ' request đồng thời vào cùng 1 slot...';
      alert.innerHTML = '';

      try {
        const res = await fetch('/api/demo/race-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ count, slot_time: '2026-11-20 08:00' })
        });
        const body = await res.json();
        updateRaceStats(body.stats);
        logs.innerText = JSON.stringify(body, null, 2);

        if (body.stats.success === 1) {
          alert.innerHTML = '<div class="alert alert-success">🔥 <b>Kiểm định bão tải thành công tuyệt đối:</b> Đúng 1 yêu cầu được xác nhận (201 Created), ' + body.stats.conflicts + ' requests bị từ chối 409 (Fast-fail) trong ' + body.stats.duration_ms + 'ms. Tỷ lệ trùng lịch: <b>0.00%</b>!</div>';
        } else {
          alert.innerHTML = '<div class="alert alert-danger">⚠️ <b>Phát hiện bất thường:</b> ' + body.stats.success + ' requests ghi thành công!</div>';
        }
      } catch (e) {
        logs.innerText = 'Lỗi: ' + e.message;
      }
    }

    function updateRaceStats(stats) {
      if (!stats) return;
      document.getElementById('stat-race-total').innerText = stats.total;
      document.getElementById('stat-race-success').innerText = stats.success;
      document.getElementById('stat-race-conflict').innerText = stats.conflicts;
      const rateVal = stats.double_booking_rate || 0;
      const rateEl = document.getElementById('stat-race-rate');
      rateEl.innerText = rateVal.toFixed(2) + '%';
      rateEl.style.color = rateVal > 0 ? 'var(--danger)' : 'var(--primary)';
    }

    async function resetSlotOnly() {
      try {
        await fetch('/api/demo/race-test', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ count: 0, slot_time: '2026-11-20 08:00' })
        });
        document.getElementById('concurrency-logs').innerText = '// Đã reset slot khám về trạng thái TRỐNG.';
        document.getElementById('concurrency-alert').innerHTML = '<div class="alert alert-info">Đã giải phóng khóa phân tán và làm trống khung giờ khám.</div>';
      } catch (e) {}
    }

    // ==================== TAB 3: SECURITY & ABAC ====================
    function updateSecRoleDescription() {
      // placeholder for quick help text
    }

    async function toggleConsent() {
      try {
        const isCurrentlyActive = document.getElementById('sec-consent-status').innerText.includes('ĐÃ');
        const res = await fetch('/api/demo/toggle-consent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ grant: !isCurrentlyActive })
        });
        await refreshSystemState();
        await fetchMedicalRecord();
      } catch (e) {
        alert('Lỗi toggle consent: ' + e.message);
      }
    }

    async function fetchMedicalRecord() {
      const select = document.getElementById('sec-user-select').value;
      const recId = document.getElementById('sec-record-id').value;
      const logs = document.getElementById('sec-response-json');
      const alertBox = document.getElementById('security-alert');
      const presignedBox = document.getElementById('sec-presigned-box');

      alertBox.innerHTML = '';
      presignedBox.style.display = 'none';

      let token = tokens.receptionist_danang;
      if (select === 'doc_dn') token = tokens.doctor_danang;
      if (select === 'pat_02') token = tokens.patient_2;

      logs.innerHTML = '<div style="text-align:center; padding:40px; color:#0284c7;">⏳ Đang xác thực quyền truy cập và kiểm tra mã hóa hồ sơ <b>' + recId + '</b>...</div>';

      try {
        const res = await fetch('/api/ehr/records/' + recId, {
          headers: { 'Authorization': 'Bearer ' + token }
        });
        document.getElementById('sec-http-status').innerText = res.status;
        const body = await res.json();

        const facilityLabel = (fid) => {
          if (fid === 'FAC_HUE') return 'Phòng khám Huế (FAC_HUE)';
          if (fid === 'FAC_DANANG') return 'Phòng khám Đà Nẵng (FAC_DANANG)';
          if (fid === 'FAC_QUANGNAM') return 'Phòng khám Quảng Nam (FAC_QUANGNAM)';
          return fid || 'Không xác định';
        };

        if (res.status === 403) {
          document.getElementById('sec-http-status').style.color = 'var(--danger)';
          alertBox.innerHTML = '<div class="alert alert-danger">🚫 <b>BỊ TỪ CHỐI (HTTP 403 FORBIDDEN):</b> Vi phạm phân quyền Contextual ABAC. Người dùng thuộc cơ sở khác cố truy cập trái phép hồ sơ Huế khi chưa có Consent. Rò rỉ thông tin = 0 byte. Đã tự động ghi nhật ký kiểm toán vi phạm an ninh!</div>';
          logs.innerHTML =
            '<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:16px;">' +
              '<div style="font-size:16px; font-weight:700; color:#b91c1c; margin-bottom:10px;">🚫 TRUY CẬP BỊ CHẶN BỞI HỆ THỐNG BẢO MẬT (HTTP 403)</div>' +
              '<div style="display:grid; grid-template-columns:160px 1fr; gap:8px 12px; font-size:13.5px;">' +
                '<div style="color:#64748b; font-weight:600;">Mã lỗi bảo mật:</div><div style="color:#991b1b; font-weight:700;">' + (body.error || 'FORBIDDEN') + '</div>' +
                '<div style="color:#64748b; font-weight:600;">Nguyên nhân:</div><div style="color:#1e293b;">' + (body.message || 'Không đủ thẩm quyền hoặc chưa có sự đồng ý (Consent) chia sẻ bệnh án từ người bệnh.') + '</div>' +
                '<div style="color:#64748b; font-weight:600;">Dữ liệu nhạy cảm lộ:</div><div style="color:#15803d; font-weight:700;">0 byte (Dữ liệu bệnh án được bảo vệ tuyệt đối)</div>' +
                '<div style="color:#64748b; font-weight:600;">Sổ nhật ký an ninh:</div><div style="color:#1e293b;">Đã tự động ghi nhận sự cố kèm chữ ký chuỗi băm HMAC-SHA256</div>' +
              '</div>' +
            '</div>';
        } else if (res.status === 200 && body.data) {
          const d = body.data;
          document.getElementById('sec-http-status').style.color = 'var(--success)';
          alertBox.innerHTML = '<div class="alert alert-success">✅ <b>TRUY CẬP HỢP LỆ (HTTP 200 OK):</b> Quyền truy cập được phê duyệt hợp pháp theo Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15. Bệnh án đã được giải mã AES-256-GCM an toàn trong bộ nhớ!</div>';
          const isRedacted = d.diagnosis === '[REDACTED]' || d.view_scope === 'ADMIN_SUMMARY_ONLY';
          logs.innerHTML =
            '<div style="background:#ffffff; border:1px solid #bbf7d0; border-radius:10px; padding:16px;">' +
              '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #e2e8f0; padding-bottom:10px; margin-bottom:12px;">' +
                '<div style="font-size:16px; font-weight:700; color:#0f2942;">📋 HỒ SƠ BỆNH ÁN ĐIỆN TỬ (ĐÃ GIẢI MÃ)</div>' +
                '<span style="background:#dcfce7; color:#166534; font-size:12px; font-weight:700; padding:4px 10px; border-radius:999px;">🔐 AES-256-GCM Hợp lệ</span>' +
              '</div>' +
              '<div style="display:grid; grid-template-columns:1fr 1fr; gap:10px 18px; font-size:13.5px; margin-bottom:12px;">' +
                '<div><span style="color:#64748b;">Họ tên bệnh nhân:</span><br><b style="color:#0f172a; font-size:15px;">' + (d.patient_name || 'Trần Thị Bình') + '</b></div>' +
                '<div><span style="color:#64748b;">Mã bệnh nhân (MPI) / Mã hồ sơ:</span><br><b style="color:#0369a1;">' + (d.patient_mpi || '-') + ' • ' + (d.id || recId) + '</b></div>' +
                '<div><span style="color:#64748b;">Cơ sở khám lưu trữ:</span><br><b>' + facilityLabel(d.facility_id) + '</b></div>' +
                '<div><span style="color:#64748b;">Bác sĩ điều trị / Ngày khám:</span><br><b>' + (d.doctor_id || '-') + ' • ' + (d.created_at ? String(d.created_at).slice(0, 10) : '-') + '</b></div>' +
              '</div>' +
              '<div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:12px; font-size:13.5px;">' +
                '<div style="margin-bottom:8px;"><b style="color:#166534;">🩺 Chẩn đoán bệnh:</b> <span style="color:#0f172a; font-weight:600;">' + (isRedacted ? '🔒 Đã ẩn thông tin lâm sàng (Chế độ hành chính)' : (d.diagnosis || 'Không có')) + '</span></div>' +
                '<div style="margin-bottom:8px;"><b style="color:#166534;">📝 Ghi chú lâm sàng:</b> <span style="color:#334155;">' + (isRedacted ? '🔒 [REDACTED]' : (d.clinical_notes || 'Không có')) + '</span></div>' +
                '<div><b style="color:#166534;">💊 Đơn thuốc chỉ định:</b> <span style="color:#0f172a; font-weight:600;">' + (isRedacted ? '🔒 [REDACTED]' : (d.prescription || 'Không có')) + '</span></div>' +
              '</div>' +
            '</div>';

          const presignedUrl = body.data?.lab_report_presigned_url || body.data?.lab_result_url;
          if (presignedUrl) {
            const fullUrl = window.location.origin + presignedUrl;
            presignedBox.style.display = 'block';
            document.getElementById('sec-presigned-url').innerText = fullUrl;
            const linkEl = document.getElementById('sec-presigned-link');
            if (linkEl) linkEl.href = fullUrl;
          }
        } else {
          document.getElementById('sec-http-status').style.color = 'var(--danger)';
          alertBox.innerHTML = '<div class="alert alert-danger">⚠️ <b>Mã phản hồi ' + res.status + ':</b> ' + (body.message || body.error) + '</div>';
          logs.innerHTML = '<div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; padding:16px; color:#9a3412;"><b>⚠️ Thông báo từ hệ thống (' + res.status + '):</b> ' + (body.message || body.error || 'Yêu cầu không hợp lệ') + '</div>';
        }
      } catch (e) {
        logs.innerHTML = '<div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:16px; color:#b91c1c;">❌ Lỗi kết nối máy chủ: ' + e.message + '</div>';
      }
    }

    // ==================== TAB 4: CIRCUIT BREAKER & OUTBOX ====================
    async function toggleHueChaos() {
      const btn = document.getElementById('btn-toggle-chaos');
      hueChaosActive = !hueChaosActive;
      try {
        await fetch('/api/demo/toggle-his-hue', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chaos: hueChaosActive })
        });
        if (hueChaosActive) {
          btn.innerText = '✅ Khôi Phục HIS Huế Trở Lại';
          btn.className = 'btn btn-success';
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-warning">⚠️ <b>Đã kích hoạt chế độ lỗi cho HIS Huế:</b> Các cuộc gọi sang HIS Huế sẽ bị lỗi / timeout để thử nghiệm Circuit Breaker.</div>';
        } else {
          btn.innerText = '💥 Giả Lập Cơ Sở Huế Mất Mạng';
          btn.className = 'btn btn-danger';
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-info">Đã khôi phục HIS Huế hoạt động bình thường.</div>';
        }
        await refreshSystemState();
      } catch (e) {
        alert('Lỗi: ' + e.message);
      }
    }

    async function bookAppointmentAtHue() {
      const logs = document.getElementById('circuit-logs');
      logs.innerText = 'Đang gửi đặt lịch tới Cơ sở Huế (FAC_HUE)...';
      try {
        const res = await fetch('/api/demo/book-hue', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' }
        });
        const body = await res.json();
        logs.innerText = JSON.stringify(body, null, 2);

        if (body.booking && body.booking.his_sync_status === 'OUTBOX_QUEUED') {
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-warning">🛡️ <b>Circuit Breaker phát huy tác dụng:</b> HIS Huế gặp sự cố (mã [FAC_HUE] sập/ngắt mạch), MediLink Core không làm gián đoạn bệnh nhân mà lưu vào hàng đợi Outbox với trạng thái <code>OUTBOX_QUEUED</code>!</div>';
        } else if (body.booking && body.booking.his_sync_status === 'SYNCED') {
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-success">✅ <b>Đồng bộ thời gian thực:</b> HIS Huế hoạt động bình thường, lịch hẹn đã được đồng bộ trực tiếp sang SOAP/XML (SYNCED)!</div>';
        }
        await refreshSystemState();
      } catch (e) {
        logs.innerText = 'Lỗi: ' + e.message;
      }
    }

    async function runOutboxWorkerReplay() {
      const logs = document.getElementById('circuit-logs');
      logs.innerText = 'Đang kích hoạt Worker quét và đồng bộ bù Outbox...';
      try {
        const res = await fetch('/api/demo/run-outbox', { method: 'POST' });
        const body = await res.json();
        logs.innerText = JSON.stringify(body, null, 2);
        if (body.syncedCount > 0) {
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-success">✅ <b>Worker hoàn tất xử lý:</b> Đã đồng bộ bù thành công ' + body.syncedCount + ' lịch hẹn tồn đọng sang HIS Huế (Eventual Consistency)!</div>';
        } else {
          document.getElementById('circuit-alert').innerHTML = '<div class="alert alert-info">ℹ️ Hàng đợi Outbox hiện trống (0 sự kiện cần bù).</div>';
        }
        await refreshSystemState();
      } catch (e) {
        logs.innerText = 'Lỗi: ' + e.message;
      }
    }

    // ==================== TAB 5: AUDIT LOG & TAMPERING ====================
    async function verifyAuditChain() {
      const details = document.getElementById('audit-verify-details');
      const statusEl = document.getElementById('audit-chain-status');
      details.innerText = 'Đang quét toàn bộ chuỗi băm HMAC-SHA256 từ khối Genesis...';

      const t0 = performance.now();
      try {
        const res = await fetch('/api/audit/verify');
        const t1 = performance.now();
        document.getElementById('audit-verify-ms').innerText = (t1 - t0).toFixed(2) + 'ms';

        const body = await res.json();
        details.innerText = JSON.stringify(body, null, 2);

        if (body.success) {
          statusEl.innerText = 'HỢP LỆ';
          statusEl.style.color = 'var(--success)';
          document.getElementById('audit-alert').innerHTML = '<div class="alert alert-success">✅ <b>Chuỗi kiểm toán nguyên vẹn 100%:</b> Không có bất kỳ dấu hiệu chỉnh sửa hay can thiệp trái phép nào!</div>';
        } else {
          statusEl.innerText = 'BỊ SỬA ĐỔI!';
          statusEl.style.color = 'var(--danger)';
          const tamperedId = body.verification ? (body.verification.tamperedBlockId || body.verification.tampered_block_id || 1) : 1;
          document.getElementById('audit-alert').innerHTML = '<div class="alert alert-danger">🚨 <b>CẢNH BÁO GIAN LẬN:</b> Phát hiện chữ ký HMAC không khớp tại bản ghi ID #' + tamperedId + '! Cơ sở dữ liệu đã bị can thiệp trái phép ngoài luồng ứng dụng!</div>';
        }
        await refreshAuditTable();
      } catch (e) {
        details.innerText = 'Lỗi: ' + e.message;
      }
    }

    async function simulateTamperAttack() {
      try {
        const res = await fetch('/api/demo/tamper-audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'tamper' })
        });
        const body = await res.json();
        document.getElementById('audit-alert').innerHTML = '<div class="alert alert-warning">⚠️ <b>Đã giả lập can thiệp CSDL:</b> Một dòng trong bảng audit_logs đã bị sửa lén trực tiếp trên đĩa mà không qua ứng dụng. Nhấn "Kiểm Tra Toàn Vẹn" để xem thuật toán phát hiện gian lận!</div>';
        await verifyAuditChain();
      } catch (e) {
        alert('Lỗi: ' + e.message);
      }
    }

    async function restoreTamper() {
      try {
        await fetch('/api/demo/tamper-audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'restore' })
        });
        document.getElementById('audit-alert').innerHTML = '<div class="alert alert-info">Đã khôi phục dữ liệu nhật ký gốc.</div>';
        await verifyAuditChain();
      } catch (e) {
        alert('Lỗi: ' + e.message);
      }
    }

    async function refreshAuditTable() {
      try {
        const res = await fetch('/api/audit/logs', {
          headers: { 'Authorization': 'Bearer ' + (tokens.admin || '') }
        });
        if (!res.ok) return;
        const body = await res.json();
        const logs = body.data || [];
        document.getElementById('audit-total-records').innerText = logs.length;

        const tbody = document.getElementById('audit-table-body');
        if (logs.length === 0) {
          tbody.innerHTML = '<tr><td colspan="8" style="text-align: center;">Chưa có bản ghi nào.</td></tr>';
          return;
        }

        tbody.innerHTML = logs.slice(0, 10).map(l => {
          let badgeClass = 'badge-driver';
          if (l.status >= 400) badgeClass = 'badge-driver" style="background:#fee2e2;color:#991b1b;';
          return '<tr>' +
            '<td><b>#' + l.id + '</b></td>' +
            '<td>' + new Date(l.timestamp).toLocaleTimeString() + '</td>' +
            '<td><code>' + l.actor + '</code></td>' +
            '<td>' + l.action + '</td>' +
            '<td>' + (l.resource_id || '-') + '</td>' +
            '<td><span class="' + badgeClass + '">' + l.status + '</span></td>' +
            '<td style="font-family:monospace;font-size:11px;">' + (l.prev_hash ? l.prev_hash.slice(0, 10) + '...' : 'GENESIS') + '</td>' +
            '<td style="font-family:monospace;font-size:11px;color:var(--primary);">' + (l.current_hash ? l.current_hash.slice(0, 14) + '...' : '-') + '</td>' +
          '</tr>';
        }).join('');
      } catch (e) {
        console.warn('Lỗi refresh table:', e);
      }
    }

    async function resetAllState() {
      if (!confirm('Bạn có chắc chắn muốn làm mới toàn bộ trạng thái hệ thống về ban đầu?')) return;
      await fetch('/api/demo/race-test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count: 0, slot_time: '2026-11-20 08:00' })
      });
      await fetch('/api/demo/tamper-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'restore' })
      });
      await fetch('/api/demo/toggle-his-hue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chaos: false })
      });
      await refreshSystemState();
      await refreshAuditTable();
      alert('Đã khôi phục toàn bộ trạng thái hệ thống thành công!');
    }

    // Auto-init on load
    window.onload = init;
  </script>
</body>
</html>`;
}

module.exports = { renderDashboardHtml };
