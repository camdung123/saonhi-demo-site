/* ============================================================
   SaoNhí — điều hướng giữa hai trang
   - Không gửi, không lưu, không thu thập bất kỳ dữ liệu nào.
   - Số điện thoại chỉ được kiểm tra định dạng ở phía trình duyệt
     để minh họa giao diện, rồi bị bỏ qua (không lưu trữ).
   ============================================================ */
(function () {
  "use strict";

  // Kết nối Supabase
const SUPABASE_URL = "https://ruzlswcjfsohuhgkilnd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QPtxhh2LT7N7fCUNzGnYzA_G31YuQD2";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

  var viewVote = document.getElementById("view-vote");
  var viewConfirm = document.getElementById("view-confirm");
  var viewDemoCode = document.getElementById("view-demo-code");
var demoCodeForm = document.getElementById("demo-code-form");
var demoCode = document.getElementById("demo-code");
var demoCodeError = document.getElementById("demo-code-error");
var demoBackBtn = document.getElementById("demo-back-btn");
  var form = document.getElementById("vote-form");
  var backBtn = document.getElementById("back-btn");
  var phone = document.getElementById("phone");
  var phoneConsent = document.getElementById("phone-consent");
  var phoneField = phone.closest(".phone-field");
  var errorEl = document.getElementById("phone-error");

  /** Chuyển đổi hiển thị giữa hai "trang" với hiệu ứng mượt. */
  function showView(toShow, toHide) {
    toHide.classList.remove("view--active");
    // Đợi hiệu ứng mờ dần rồi mới ẩn hẳn khỏi luồng tài liệu.
    window.setTimeout(function () {
      toHide.hidden = true;
      toShow.hidden = false;
      // Buộc trình duyệt tính lại layout trước khi thêm lớp hoạt ảnh.
      void toShow.offsetWidth;
      toShow.classList.add("view--active");
      window.scrollTo({ top: 0, behavior: "smooth" });
      var firstHeading = toShow.querySelector("h1, h2");
      if (firstHeading) {
        firstHeading.setAttribute("tabindex", "-1");
        firstHeading.focus({ preventScroll: true });
      }
    }, 220);
  }

  /** Kiểm tra định dạng số điện thoại (chỉ để minh họa). */
  function isValidPhone(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 11;
  }

  function clearError() {
    phoneField.classList.remove("is-invalid");
    errorEl.hidden = true;
  }

  form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (!isValidPhone(phone.value)) {
    phoneField.classList.add("is-invalid");
    errorEl.hidden = false;
    phone.focus();
    return;
  }

  clearError();

  const { error } = await supabaseClient
  .from("demo_contacts")
  .insert({
    phone_number: phone.value.trim(),
    phone_consent: phoneConsent.checked,
    consented_at: new Date().toISOString()
  });

if (error) {
  alert("Chưa lưu được số điện thoại. Vui lòng thử lại.");
  console.error(error);
  return;
}

  alert("Bạn đã tiếp tục thành công!");
showView(viewDemoCode, viewVote);
});

  phone.addEventListener("input", clearError);

  backBtn.addEventListener("click", function () {
    form.reset();
    clearError();
    showView(viewVote, viewConfirm);
  });
 
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackText = document.getElementById("feedback-text");
  const feedbackStatus = document.getElementById("feedback-status");

  feedbackForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const content = feedbackText.value.trim();

    if (!content) {
      feedbackStatus.textContent = "Vui lòng nhập ý kiến.";
      return;
    }

    const { error } = await supabaseClient
      .from("demo_feedback")
      .insert({ feedback_text: content });

    if (error) {
      console.error(error);
      feedbackStatus.textContent = "Gửi chưa thành công. Vui lòng thử lại.";
      return;
    }

    feedbackStatus.textContent = "Ý kiến đã được ghi nhận.";
    feedbackForm.reset();
    showView(viewConfirm, viewDemoCode);
  });
    

  // Biểu mẫu liên hệ riêng
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const contactPhone = contactForm.querySelector(
      'input:not([type="checkbox"])'
    );
    const contactConsent = document.getElementById("contact-consent");
    const contactStatus = document.getElementById("contact-status");

    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();

      const phoneNumber = contactPhone.value.trim();

      if (!/^[0-9+\s()-]{9,15}$/.test(phoneNumber)) {
        contactStatus.textContent = "Vui lòng nhập số điện thoại hợp lệ.";
        return;
      }

      if (!contactConsent.checked) {
        contactStatus.textContent = "Vui lòng xác nhận đồng ý.";
        return;
      }

      const { error } = await supabaseClient
        .from("demo_contacts")
        .insert({
          phone_number: phoneNumber,
          phone_consent: true,
          consented_at: new Date().toISOString()
        });

      if (error) {
        console.error(error);
        contactStatus.textContent = "Gửi chưa thành công. Vui lòng thử lại.";
        return;
      }

      contactStatus.textContent = "Thông tin liên hệ đã được lưu.";
      contactForm.reset();
    });
  }
})();

