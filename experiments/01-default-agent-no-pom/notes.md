# Experiment 01 — Notes

## 1. Đánh giá chung

Default Copilot Agent đã generate được Playwright test dựa trên test plan mà không sử dụng POM.

Code tương đối dễ đọc, cấu trúc đơn giản. Tuy nhiên, test chưa chạy thành công do một số locator không khớp với UI thực tế.

## 2. Điểm tốt

- Hiểu và triển khai được các bước trong test plan.

- Sử dụng Playwright locators và assertions phù hợp ở nhiều vị trí.

- Tuân theo cấu hình và cách import hiện có của project.

- Không tự ý đưa POM hoặc các abstraction mới vào code.

- Có kiểm tra cấu trúc project trước khi generate.

## 3. Điểm chưa tốt

- Một số locator chưa chính xác so với DOM thực tế.

- Giả định sai role và accessible name của một số element.

- Chưa xác minh được khả năng chạy thành công của test.

## 4. Kết luận

Agent có thể generate Playwright test theo test plan mà không cần hướng dẫn kiến trúc cụ thể.

Tuy nhiên, kết quả vẫn phụ thuộc vào độ chính xác của locator và mức độ hiểu biết về UI thực tế.

Đây là kết quả baseline để so sánh với các experiment tiếp theo khi bổ sung hướng dẫn POM, code example và project instructions.

**Trạng thái:** Generate hoàn tất, execution failed.