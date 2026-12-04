<template>
  <div class="r15-page">
    <a class="r15-skip" href="#r15-form-title">{{ copy.skip }}</a>
    <div class="r15-shell">
      <header class="r15-brand">
        <img class="r15-logo" :src="logo" alt="Brasper" />
        <div class="r15-flags" aria-hidden="true">
          <img :src="peru" alt="" />
          <img :src="brasil" alt="" />
        </div>
      </header>

      <main>
        <img class="r15-banner" :src="campaignLocale === 'es' ? headerEs : headerPt" alt="" width="1280" height="658" fetchpriority="high" />

        <section class="r15-content" aria-labelledby="r15-title">
          <h1 id="r15-title">{{ copy.title }}</h1>
          <p v-if="formVisible" class="r15-intro">{{ copy.intro }}</p>

          <div class="r15-form-card">
            <h2 id="r15-form-title" tabindex="-1">{{ panelTitle }}</h2>
            <p
              v-if="notice"
              id="r15-invitation"
              ref="invitationNotice"
              class="r15-notice"
              :data-result="hasReceipt ? 'success' : undefined"
              role="status"
              tabindex="-1"
            >
              {{ notice }}
            </p>
            <button
              v-if="canRetry"
              ref="retryButton"
              class="r15-secondary"
              type="button"
              @click="retryVerification"
            >
              {{ copy.retryVerification }}
            </button>
            <p id="r15-privacy" class="r15-hint r15-privacy">
              {{ copy.privacyPurpose }}
              <a v-if="privacyUrl" :href="privacyUrl" target="_blank" rel="noopener noreferrer">{{ copy.privacyLink }}</a>
            </p>
            <form
              v-if="formVisible"
              ref="formElement"
              novalidate
              :aria-busy="sending || state === 'checking'"
              :aria-describedby="notice ? 'r15-invitation' : undefined"
              @submit.prevent="submit"
            >
              <fieldset :disabled="disabled" aria-labelledby="r15-form-title">
                <p class="r15-required">{{ copy.required }}</p>
                <div class="r15-fields">
                  <div>
                    <label for="r15-full-name">{{ copy.fullName }} *</label>
                    <input
                      id="r15-full-name"
                      v-model.trim="form.full_name"
                      name="full_name"
                      autocomplete="name"
                      minlength="3"
                      maxlength="120"
                      required
                      v-bind="fieldState('full_name')"
                    />
                    <p v-if="errors.full_name" id="r15-error-full_name" class="r15-field-error">{{ errors.full_name }}</p>
                  </div>
                  <div>
                    <label for="r15-email">{{ copy.email }} *</label>
                    <input
                      id="r15-email"
                      v-model.trim="form.email"
                      name="email"
                      type="email"
                      autocomplete="email"
                      maxlength="254"
                      required
                      v-bind="fieldState('email')"
                    />
                    <p v-if="errors.email" id="r15-error-email" class="r15-field-error">{{ errors.email }}</p>
                  </div>
                  <div>
                    <div class="r15-phone">
                      <div>
                        <label for="r15-country-code">{{ copy.dial }}</label>
                        <select
                          id="r15-country-code"
                          v-model="form.whatsapp_country_code"
                          name="whatsapp_country_code"
                          autocomplete="tel-country-code"
                          v-bind="fieldState('whatsapp_country_code')"
                        >
                          <option value="+51">+51</option>
                          <option value="+55">+55</option>
                        </select>
                      </div>
                      <div>
                        <label for="r15-phone">{{ copy.phone }} *</label>
                        <input
                          id="r15-phone"
                          v-model.trim="form.whatsapp_number"
                          name="whatsapp_number"
                          type="tel"
                          inputmode="tel"
                          autocomplete="tel-national"
                          maxlength="24"
                          required
                          v-bind="fieldState('whatsapp_number', 'r15-phone-hint')"
                        />
                      </div>
                    </div>
                    <p id="r15-phone-hint" class="r15-hint">{{ phoneHint }}</p>
                    <p v-if="errors.whatsapp_country_code" id="r15-error-whatsapp_country_code" class="r15-field-error">{{ errors.whatsapp_country_code }}</p>
                    <p v-if="errors.whatsapp_number" id="r15-error-whatsapp_number" class="r15-field-error">{{ errors.whatsapp_number }}</p>
                  </div>
                  <div>
                    <label for="r15-nationality">{{ copy.nationality }} *</label>
                    <select
                      id="r15-nationality"
                      v-model="form.nationality"
                      name="nationality"
                      autocomplete="off"
                      required
                      v-bind="fieldState('nationality')"
                    >
                      <option disabled value="">{{ copy.chooseNationality }}</option>
                      <option value="PE">{{ copy.peruvian }}</option>
                      <option value="BR">{{ copy.brazilian }}</option>
                    </select>
                    <p v-if="errors.nationality" id="r15-error-nationality" class="r15-field-error">{{ errors.nationality }}</p>
                  </div>
                </div>

                <label class="r15-check">
                  <input
                    v-model="form.privacy_consent"
                    name="privacy_consent"
                    type="checkbox"
                    required
                    v-bind="fieldState('privacy_consent', 'r15-privacy')"
                  />
                  <span>{{ copy.consent }} *</span>
                </label>
                <p v-if="errors.privacy_consent" id="r15-error-privacy_consent" class="r15-field-error">{{ errors.privacy_consent }}</p>

                <label class="r15-check">
                  <input v-model="form.marketing_optin" name="marketing_optin" type="checkbox" v-bind="fieldState('marketing_optin')" />
                  <span>{{ copy.marketing }}</span>
                </label>
                <p v-if="errors.marketing_optin" id="r15-error-marketing_optin" class="r15-field-error">{{ errors.marketing_optin }}</p>

                <p class="r15-hint r15-eligibility">{{ copy.eligibility }}</p>
                <button class="r15-submit" type="submit">{{ sending ? copy.sending : copy.send }}</button>
              </fieldset>
              <p v-if="feedback" ref="feedbackElement" class="r15-feedback" data-result="error" role="status" tabindex="-1">
                {{ feedback }}
              </p>
            </form>
          </div>
        </section>

        <img class="r15-banner" :src="campaignLocale === 'es' ? footerEs : footerPt" alt="" width="1280" height="488" loading="lazy" />
      </main>
      <footer class="r15-footer">© 2026 Brasper Transferencias</footer>
    </div>
    <dialog
      ref="confirmation"
      class="r15-dialog"
      aria-labelledby="r15-confirmation-title"
      aria-describedby="r15-confirmation-description"
      @close="restoreConfirmationFocus"
    >
      <h2 id="r15-confirmation-title">{{ copy.thankYou }}</h2>
      <p id="r15-confirmation-description">{{ copy.accepted }}</p>
      <form method="dialog">
        <button class="r15-submit" autofocus>{{ copy.close }}</button>
      </form>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Domain } from '@/interface/infrastructure/services'
import { useSeo } from '@/interface/presentation/composables/useSeo'
import logo from '@/assets/images/r15/logo_brasper_original.webp'
import peru from '@/assets/images/r15/peru.png'
import brasil from '@/assets/images/r15/brasil.webp'
import headerEs from '@/assets/images/r15/cabecera_ES.webp'
import headerPt from '@/assets/images/r15/cabecera_PT.webp'
import footerEs from '@/assets/images/r15/pie_ES.webp'
import footerPt from '@/assets/images/r15/pie_PT.webp'
import { r15Copy } from './r15Copy'

const { campaignLocale } = defineProps<{ campaignLocale: 'es' | 'pt-BR' }>()
const copy = computed(() => r15Copy[campaignLocale])
const route = useRoute()
const invitationToken = computed(() => typeof route.query.t === 'string' ? route.query.t.trim() : '')
const privacyUrl = computed(() => {
  const settings = campaignLocale === 'es' ? import.meta.env.VITE_R15_PRIVACY_URL_ES : import.meta.env.VITE_R15_PRIVACY_URL_PT
  try {
    const url = new URL(settings?.trim() ?? '')
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : ''
  } catch {
    return ''
  }
})

useSeo(computed(() => ({
  title: copy.value.seoTitle,
  description: copy.value.intro,
  image: campaignLocale === 'es' ? headerEs : headerPt,
  robots: 'noindex,nofollow,noarchive'
})))

type InvitationState =
  | 'missing' | 'checking' | 'ready' | 'test-ready'
  | 'received' | 'test-received' | 'invalid' | 'conflict'
  | 'verify-unavailable' | 'verify-limited' | 'submit-unconfirmed'

function initialForm() {
  return {
    full_name: '',
    email: '',
    whatsapp_country_code: campaignLocale === 'es' ? '+51' : '+55',
    whatsapp_number: '',
    nationality: '',
    privacy_consent: false,
    marketing_optin: false
  }
}

const form = reactive(initialForm())
type Field = keyof typeof form
const fields = Object.keys(form) as Field[]
const errors = ref<Partial<Record<Field, string>>>({})
const formElement = ref<HTMLFormElement>()
const feedbackElement = ref<HTMLElement>()
const invitationNotice = ref<HTMLElement>()
const retryButton = ref<HTMLButtonElement>()
const confirmation = ref<HTMLDialogElement>()
const state = ref<InvitationState>('missing')
const feedback = ref('')
const sending = ref(false)

let verification: AbortController | undefined
let submission: AbortController | undefined

const hasReceipt = computed(() => state.value === 'received' || state.value === 'test-received')
const formVisible = computed(() => !hasReceipt.value && state.value !== 'invalid' && state.value !== 'conflict')
const disabled = computed(() => sending.value || (state.value !== 'ready' && state.value !== 'test-ready'))
const canRetry = computed(() => ['verify-unavailable', 'verify-limited', 'submit-unconfirmed'].includes(state.value))
const panelTitle = computed(() => {
  if (state.value === 'received') return copy.value.receivedTitle
  if (state.value === 'test-received') return copy.value.testReceivedTitle
  return copy.value.formTitle
})
const notice = computed(() => ({
  missing: copy.value.invitation,
  checking: copy.value.checkingInvitation,
  ready: '',
  'test-ready': copy.value.testInvitation,
  received: copy.value.accepted,
  'test-received': copy.value.testAccepted,
  invalid: copy.value.invalidInvitation,
  conflict: copy.value.conflict,
  'verify-unavailable': copy.value.verificationUnavailable,
  'verify-limited': copy.value.verificationLimited,
  'submit-unconfirmed': copy.value.unavailable
})[state.value])
const isPeruvianNumber = computed(() => form.whatsapp_country_code === '+51')
const phoneHint = computed(() => isPeruvianNumber.value ? copy.value.phonePe : copy.value.phoneBr)

async function postR15(
  resource: 'status' | 'requests',
  payload: Record<string, unknown>,
  controller: AbortController
) {
  const timeout = window.setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch(Domain.apiUrl('marketing/r15/' + resource), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      redirect: 'error',
      signal: controller.signal,
      body: JSON.stringify(payload)
    })
    const json: unknown = response.ok || response.status === 422
      ? await response.json().catch(() => null)
      : null
    const data = json && typeof json === 'object' && !Array.isArray(json)
      ? json as Record<string, unknown>
      : null
    return { ok: response.ok, status: response.status, data }
  } finally {
    window.clearTimeout(timeout)
  }
}

async function verifyInvitation() {
  verification?.abort()
  verification = undefined
  const token = invitationToken.value
  if (!token) {
    state.value = 'missing'
    return false
  }

  state.value = 'checking'
  const controller = new AbortController()
  verification = controller
  try {
    const result = await postR15('status', {
      locale: campaignLocale,
      secure_campaign_token: token
    }, controller)
    if (verification !== controller) return false

    if (result.status === 400 || result.status === 403 || result.status === 422) {
      state.value = 'invalid'
    } else if (result.status === 429) {
      state.value = 'verify-limited'
    } else if (
      result.ok &&
      typeof result.data?.submitted === 'boolean' &&
      typeof result.data.test === 'boolean' &&
      !(result.data.submitted && result.data.test)
    ) {
      state.value = result.data.test ? 'test-ready' : result.data.submitted ? 'received' : 'ready'
    } else {
      state.value = 'verify-unavailable'
    }
  } catch {
    if (verification !== controller) return false
    state.value = 'verify-unavailable'
  } finally {
    if (verification === controller) verification = undefined
  }
  return true
}

async function retryVerification() {
  if (!canRetry.value) return
  if (!await verifyInvitation()) return
  await nextTick()
  const target = disabled.value
    ? retryButton.value ?? invitationNotice.value
    : formElement.value?.querySelector<HTMLElement>('#r15-full-name')
  target?.focus()
}

function cancelRequests() {
  verification?.abort()
  submission?.abort()
  verification = undefined
  submission = undefined
}

watch([invitationToken, () => campaignLocale], () => {
  cancelRequests()
  confirmation.value?.close()
  Object.assign(form, initialForm())
  errors.value = {}
  feedback.value = ''
  sending.value = false
  void verifyInvitation()
}, { immediate: true })

function recheckRestoredPage(event: PageTransitionEvent) {
  if (event.persisted && !sending.value && !confirmation.value?.open) void verifyInvitation()
}

onMounted(() => window.addEventListener('pageshow', recheckRestoredPage))
onBeforeUnmount(() => {
  window.removeEventListener('pageshow', recheckRestoredPage)
  cancelRequests()
})

function fieldState(field: Field, hint?: string) {
  const invalid = Boolean(errors.value[field])
  return {
    'aria-invalid': invalid || undefined,
    'aria-describedby': [hint, invalid && 'r15-error-' + field].filter(Boolean).join(' ') || undefined
  }
}

async function focusFeedback() {
  await nextTick()
  const target = formElement.value?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? feedbackElement.value
  target?.focus()
}

function restoreConfirmationFocus() {
  if (state.value === 'received') invitationNotice.value?.focus()
}

function assignApiFieldErrors(body: unknown) {
  if (!body || typeof body !== 'object' || !('detail' in body) || !Array.isArray(body.detail)) return
  for (const issue of body.detail) {
    if (!issue || !Array.isArray(issue.loc)) continue
    const field = fields.find((name) => issue.loc.includes(name))
    if (field) errors.value[field] = field === 'whatsapp_number' ? phoneHint.value : copy.value.fieldErrors[field]
  }
}

async function submit() {
  if (disabled.value) return
  feedback.value = ''
  const issues: Partial<Record<Field, string>> = {}
  const number = form.whatsapp_number.replace(/[\s()-]/g, '')
  const phonePattern = isPeruvianNumber.value ? /^9[0-9]{8}$/ : /^[1-9][0-9]9[0-9]{8}$/
  const email = formElement.value?.querySelector<HTMLInputElement>('#r15-email')
  if (form.full_name.length < 3) issues.full_name = copy.value.fieldErrors.full_name
  if (!form.email || !email?.validity.valid) issues.email = copy.value.fieldErrors.email
  if (!phonePattern.test(number)) issues.whatsapp_number = phoneHint.value
  if (!['PE', 'BR'].includes(form.nationality)) issues.nationality = copy.value.fieldErrors.nationality
  if (!form.privacy_consent) issues.privacy_consent = copy.value.fieldErrors.privacy_consent
  errors.value = issues

  if (Object.keys(issues).length > 0) {
    feedback.value = copy.value.checkFields
    await focusFeedback()
    return
  }

  const token = invitationToken.value
  const locale = campaignLocale
  const controller = new AbortController()
  submission = controller
  sending.value = true
  let openConfirmation = false
  try {
    const result = await postR15('requests', {
      ...form,
      whatsapp_number: number,
      campaign: 'BRASPER_R15_2026',
      locale,
      secure_campaign_token: token
    }, controller)
    if (submission !== controller) return

    if (result.ok && result.data?.accepted === true && typeof result.data.test === 'boolean') {
      state.value = result.data.test ? 'test-received' : 'received'
      openConfirmation = !result.data.test
      Object.assign(form, initialForm())
    } else if (result.status === 400 || result.status === 403) {
      state.value = 'invalid'
    } else if (result.status === 409) {
      state.value = 'conflict'
    } else if (result.status === 422) {
      assignApiFieldErrors(result.data)
      feedback.value = copy.value.checkFields
    } else if (result.status === 429) {
      state.value = 'verify-limited'
    } else {
      state.value = 'submit-unconfirmed'
    }
  } catch {
    if (submission !== controller) return
    state.value = 'submit-unconfirmed'
  } finally {
    if (submission === controller) {
      submission = undefined
      sending.value = false
    }
  }

  await nextTick()
  if (token !== invitationToken.value || locale !== campaignLocale) return
  const dialog = confirmation.value
  if (openConfirmation && state.value === 'received' && dialog?.showModal) {
    dialog.showModal()
  } else if (feedback.value) {
    await focusFeedback()
  } else {
    invitationNotice.value?.focus()
  }
}
</script>

<style scoped>
.r15-page {
  min-height: 100vh;
  padding: 28px clamp(14px, 4vw, 44px);
  background: #edf5fd;
  color: #183454;
  font: 400 1rem/1.55 system-ui, sans-serif;
}

.r15-shell {
  max-width: 850px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid #d3e2f3;
  border-radius: 19px;
  background: #fff;
}

.r15-brand {
  display: flex;
  min-height: 76px;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px clamp(18px, 4vw, 38px);
}

.r15-logo {
  width: min(186px, 52%);
  max-height: 52px;
  object-fit: contain;
  object-position: left center;
}

.r15-flags {
  display: flex;
  align-items: center;
  gap: 8px;
}

.r15-flags img {
  width: 27px;
  height: 18px;
  object-fit: cover;
  border-radius: 2px;
}

.r15-banner {
  display: block;
  width: 100%;
  height: auto;
}

.r15-content {
  padding: clamp(24px, 5vw, 44px) clamp(18px, 6vw, 60px);
  background: #f6faff;
}

.r15-content h1,
.r15-content h2 {
  color: #103a79;
  font-weight: 760;
  line-height: 1.15;
}

.r15-content h1 {
  font-size: clamp(1.76rem, 4.75vw, 2.7rem);
  letter-spacing: -.035em;
}

.r15-content h2 {
  font-size: 1.35rem;
  letter-spacing: -.018em;
}

.r15-intro {
  max-width: 55ch;
  margin-top: 10px;
  color: #465e7a;
}

.r15-form-card {
  margin-top: 24px;
  padding: clamp(16px, 4vw, 28px);
  border: 1px solid #cfdff2;
  border-radius: 14px;
  background: white;
}

.r15-notice,
.r15-feedback {
  margin-top: 16px;
  padding: 11px 14px;
  border: 1px solid #c7dcf7;
  border-radius: 8px;
  background: #edf5ff;
  color: #174780;
}

.r15-feedback[data-result="error"] {
  border-color: #efc6c3;
  background: #fff3f2;
  color: #8c2421;
}

.r15-notice[data-result="success"] {
  border-color: #b9ddcd;
  background: #edf9f2;
  color: #18543a;
}

.r15-form-card fieldset {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

.r15-required,
.r15-hint,
.r15-field-error {
  color: #4c6078;
  font-size: .875rem;
}

.r15-required {
  margin: 12px 0 16px;
}

.r15-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px 18px;
}

.r15-fields label {
  display: block;
  margin-bottom: 5px;
  color: #1b416d;
  font-size: .875rem;
  font-weight: 670;
}

.r15-fields input,
.r15-fields select {
  width: 100%;
  min-height: 48px;
  padding: 8px 10px;
  border: 1px solid #7898bc;
  border-radius: 8px;
  background: #fff;
  color: #183454;
  font-size: 1rem;
}

.r15-phone {
  display: grid;
  grid-template-columns: 5.05rem minmax(0, 1fr);
  gap: 8px;
}

.r15-hint,
.r15-field-error {
  margin-top: 5px;
}

.r15-field-error {
  color: #8c2421;
}

.r15-form-card [aria-invalid="true"] {
  border-color: #b6342f;
}

.r15-check {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
  font-size: .9375rem;
  cursor: pointer;
}

.r15-check input {
  flex: none;
  width: 18px;
  height: 18px;
  accent-color: #0e58cc;
}

.r15-form-card fieldset:disabled .r15-check {
  cursor: default;
}

.r15-fields :disabled {
  border-color: #b5c7da;
  background: #f5f8fc;
}

.r15-submit {
  width: 100%;
  min-height: 48px;
  margin-top: 16px;
  padding: 10px 14px;
  border: 0;
  border-radius: 8px;
  background: #0d54c6;
  color: white;
  font-weight: 700;
  cursor: pointer;
}

.r15-submit:hover:not(:disabled) { background: #1147a1; }
.r15-submit:active:not(:disabled) { background: #123c80; }
.r15-submit:disabled { background: #dbe8f8; color: #38577f; cursor: default; }

.r15-eligibility { margin-top: 14px; }
.r15-privacy { margin-top: 10px; }

.r15-privacy a {
  color: #064ea9;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.r15-footer {
  padding: 15px 20px;
  color: #546681;
  font-size: .8125rem;
  text-align: center;
}

.r15-page :focus-visible {
  outline: 3px solid #0d62d7;
  outline-offset: 3px;
}

.r15-skip {
  position: fixed;
  z-index: 1;
  top: 12px;
  left: 12px;
  padding: 10px 14px;
  border-radius: 5px;
  background: white;
  color: #064ea9;
}

.r15-skip:not(:focus) {
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.r15-dialog {
  position: fixed;
  inset: 0;
  width: min(26rem, calc(100% - 32px));
  max-height: calc(100% - 32px);
  margin: auto;
  padding: clamp(20px, 5vw, 28px);
  overflow: auto;
  border: 1px solid #cfdff2;
  border-radius: 14px;
  background: #fff;
  color: #183454;
  font: inherit;
}

.r15-dialog::backdrop { background: rgb(16 43 78 / 0.38); }

.r15-dialog h2 {
  color: #103a79;
  font-size: clamp(1.25rem, 4vw, 1.5rem);
  font-weight: 760;
  line-height: 1.2;
  text-wrap: balance;
}

.r15-dialog p { margin-top: 10px; }

.r15-dialog form { display: flex; justify-content: flex-end; }

.r15-secondary {
  min-height: 44px;
  margin-top: 14px;
  padding: 8px 14px;
  border: 1px solid #7898bc;
  border-radius: 8px;
  background: #fff;
  color: #103a79;
  font-weight: 700;
  cursor: pointer;
}

.r15-secondary:hover { background: #edf5ff; }

.r15-dialog .r15-submit { width: auto; min-width: 92px; }
@media (max-width: 639px) {
  .r15-page { padding: 0; }
  .r15-shell { border: 0; border-radius: 0; }
  .r15-brand { min-height: 64px; }
  .r15-fields { grid-template-columns: 1fr; }
}
</style>
