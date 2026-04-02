import * as age from "age-encryption";

const $ = (id) => document.getElementById(id);

const pass = $("pass");
const togglePass = $("togglePass");
const genStrength = $("genStrength");
const btnGenSecret = $("btnGenSecret");
const btnEncText = $("btnEncText");
const btnDecText = $("btnDecText");
const copyCipher = $("copyCipher");
const plain = $("plain");
const cipher = $("cipher");
const cipherIn = $("cipherIn");
const plainOut = $("plainOut");
const fileEnc = $("fileEnc");
const fileDec = $("fileDec");
const btnEncFile = $("btnEncFile");
const btnDecFile = $("btnDecFile");
const status = $("status");

function setStatus(msg, isError = false) {
  status.textContent = msg;
  status.classList.toggle("error", Boolean(isError));
}

function getPassphrase() {
  const p = pass.value.trim();
  if (!p) {
    setStatus("Введите общий секрет (пароль).", true);
    pass.focus();
    return null;
  }
  return p;
}

/**
 * Криптостойкая случайная строка (Base64), как `openssl rand -base64 <len>`.
 * @param {number} byteLength — сколько байт энтропии (32 → 256 бит).
 */
function randomSecretBase64(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

togglePass.addEventListener("click", () => {
  const show = pass.type === "password";
  pass.type = show ? "text" : "password";
  togglePass.textContent = show ? "Скрыть" : "Показать";
  togglePass.setAttribute("aria-pressed", String(show));
});

btnGenSecret.addEventListener("click", () => {
  const n = parseInt(genStrength.value, 10);
  const bytes = Number.isFinite(n) && n > 0 && n <= 64 ? n : 32;
  pass.value = randomSecretBase64(bytes);
  pass.type = "text";
  togglePass.textContent = "Скрыть";
  togglePass.setAttribute("aria-pressed", "true");
  setStatus(
    `Секрет сгенерирован: ${bytes * 8} бит энтропии (случайные байты). Сохраните офлайн, не отправляйте мессенджером.`
  );
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const name = tab.dataset.tab;
    document.querySelectorAll(".tab").forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".panel").forEach((p) => {
      const show = p.id === `panel-${name}`;
      p.hidden = !show;
    });
  });
});

btnEncText.addEventListener("click", async () => {
  const pwd = getPassphrase();
  if (!pwd) return;
  const text = plain.value;
  if (!text) {
    setStatus("Введите текст для шифрования.", true);
    return;
  }
  setStatus("Шифрование…");
  try {
    const enc = new age.Encrypter();
    enc.setPassphrase(pwd);
    const raw = await enc.encrypt(text);
    const armored = age.armor.encode(raw);
    cipher.value = armored;
    copyCipher.disabled = false;
    setStatus("Готово. Скопируйте блок и отправьте в мессенджер.");
  } catch (e) {
    console.error(e);
    setStatus(e instanceof Error ? e.message : "Ошибка шифрования.", true);
  }
});

btnDecText.addEventListener("click", async () => {
  const pwd = getPassphrase();
  if (!pwd) return;
  const armored = cipherIn.value.trim();
  if (!armored) {
    setStatus("Вставьте зашифрованный блок.", true);
    return;
  }
  setStatus("Расшифровка…");
  try {
    const raw = age.armor.decode(armored);
    const dec = new age.Decrypter();
    dec.addPassphrase(pwd);
    const out = await dec.decrypt(raw, "text");
    plainOut.value = out;
    setStatus("Расшифровано.");
  } catch (e) {
    console.error(e);
    plainOut.value = "";
    setStatus(
      e instanceof Error ? e.message : "Неверный пароль или повреждённые данные.",
      true
    );
  }
});

copyCipher.addEventListener("click", async () => {
  const t = cipher.value;
  if (!t) return;
  try {
    await navigator.clipboard.writeText(t);
    setStatus("Скопировано в буфер обмена.");
  } catch {
    setStatus("Не удалось скопировать — выделите текст вручную.", true);
  }
});

btnEncFile.addEventListener("click", async () => {
  const pwd = getPassphrase();
  if (!pwd) return;
  const file = fileEnc.files?.[0];
  if (!file) {
    setStatus("Выберите файл.", true);
    return;
  }
  setStatus("Шифрование файла…");
  try {
    const enc = new age.Encrypter();
    enc.setPassphrase(pwd);
    const outStream = await enc.encrypt(file.stream());
    const blob = await new Response(outStream).blob();
    const name = file.name + ".age";
    downloadBlob(blob, name);
    setStatus(`Сохранено: ${name}`);
  } catch (e) {
    console.error(e);
    setStatus(e instanceof Error ? e.message : "Ошибка шифрования файла.", true);
  }
});

btnDecFile.addEventListener("click", async () => {
  const pwd = getPassphrase();
  if (!pwd) return;
  const file = fileDec.files?.[0];
  if (!file) {
    setStatus("Выберите файл .age.", true);
    return;
  }
  setStatus("Расшифровка файла…");
  try {
    const dec = new age.Decrypter();
    dec.addPassphrase(pwd);
    const outStream = await dec.decrypt(file.stream());
    const blob = await new Response(outStream).blob();
    let name = file.name;
    if (name.toLowerCase().endsWith(".age")) {
      name = name.slice(0, -4);
    }
    if (!name) name = "decrypted.bin";
    downloadBlob(blob, name);
    setStatus(`Сохранено: ${name}`);
  } catch (e) {
    console.error(e);
    setStatus(e instanceof Error ? e.message : "Неверный пароль или файл.", true);
  }
});

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

