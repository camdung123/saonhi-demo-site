
(function () {
  "use strict";

  const SUPABASE_URL = "https://ruzlswcjfsohuhgkilnd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_QPtxhh2LT7N7fCUNzGnYzA_G31YuQD2";

  const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  const form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const fullName = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const consent = form.querySelector('input[type="checkbox"]');

    if (!consent || !consent.checked) {
      alert("Vui lòng xác nhận đồng ý lưu thông tin.");
      return;
    }

    const { error } = await client
      .from("demo_contacts")
      .insert({
        full_name: fullName,
        phone_number: phone,
        phone_consent: true,
        consented_at: new Date().toISOString()
      });

    if (error) {
      console.error(error);
      alert("Chưa lưu được thông tin. Vui lòng thử lại.");
      return;
    }

    alert("Thông tin liên hệ đã được lưu thành công!");
    form.reset();
  });
})();