# Experiment 02 — Notes

## 1. Đánh giá chung

Default Copilot Agent đã áp dụng POM theo yêu cầu, tạo riêng LoginPage và InventoryPage, tách locator và UI actions khỏi test scenario.

Tuy nhiên, generated test chưa bao phủ đầy đủ các verification points trong test plan.

## 2. Điểm tốt

- Có sử dụng POM theo yêu cầu.

- Tách login actions và inventory locator vào Page Object.

- Test tập trung vào scenario và assertions.

- Không phát sinh dependency hoặc thay đổi configuration.

## 3. Điểm chưa tốt

- Agent không đọc được test plan tại thời điểm generate.

- Tự giả định happy-path scenario và generate code dựa trên thông tin chưa đầy đủ.

- Thiếu nhiều verification points được mô tả trong test plan.

## 4. Kết luận

Agent có thể áp dụng POM khi được yêu cầu rõ ràng.

Tuy nhiên, kết quả chưa phản ánh đầy đủ test plan do Agent không tiếp cận được input tại thời điểm generation.

**Trạng thái:** Generate hoàn tất, execution pending.