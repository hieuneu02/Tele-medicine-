import { useMemo, useEffect, useState, useRef, useCallback } from 'react';
import { uuid } from 'expo-modules-core';
import {
  AppState, BackHandler, Clipboard, Image, Keyboard, Linking, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const orange = '#ED5927';
const gray = '#606367';
const logo = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAD0CAYAAACsLwv+AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAs3SURBVHhe7d0tcBxHAsVxw4MHjyXE3a5DgQcNBUUS9YTkoGFgoJig4MGFgYKBCw0FDQNVjqwICubq9cxE656Znf2Yj/74/6peVars2NrZed6Znt7uN28AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAzxW5t3jlX2vfLmy/32q7HUnzly0v+f3n775R/hnAFiBClkX1N49VebjU2X/OinOvjxVZvuns78+OvtB/yiEfxeAiX3+8e139aes2XZKOXnMgwquT/nnn775Z/izADjB5+///a8vzvz85OynbukWjLN3lBs4kb8HruxvnWKtHX95bm+fr+y34c8MIPBYmcsnZ+87RYoyZqPbgPA1AMXTyHM6RQ5jNro1CF8TUBxdukZ5aX1kvjj7/FiZX3gMhiLpxG8eOemetFOQZOPspy8/vPtP+HqBbPnHT2uPWs8cfVqHrxvIjiZuZPepPBDdSvCYC1nSia2JGuFJn3/MAyPhyEo98GV+757sZcQPmF3Z9+FxAZJTT9c0D+FJXlycffmjeuvC4wMkw8/2cva5c3IXHE0fDY8TED19GpUy+HVsKDWS0nwPuXMik9dQaiSBMh8eSo2oUebjQ6kRJcp8eig1okKZzw+lRhQo83Sh1FgVZZ4+lBqroMzzhVJjUX7Rvp4TkUwXSo1FNIvVd05AMn0oNWZFmZcPpcYsKPN6odSYFGVeP5Qak6DM8YRS4yyUOb5QapyEMk8cv4mA32TvWo/9tPjDIdvp6Pe0W9+22+Gy8CCOQpkniArs7A1rdGNV2oitc3KS8Tj70m4/y7Y4iIL2aOqcqGRvtJqpFtXnMhhRoczHxmxZxRNRosyHR7thsHA+okWZD4z24nLmIjx+Q+r9u8yFBhjrHUM0wj0avRfX+uTXqDY7WeIolHk8Wldcj5nCY7erfaTkt8WdZRM+/7jr9ph/UFAYyjyePyvzv6HBrsfKXOrXF98VhNF0hCjz/jSbt1/uHjNd/vrNAyqziWo3EGfvmT1WMMo8FvNxdwaXilwv6LDwJ/GR0eMzil0QnZhlbud6VG53B6LqZZbiLnIYil0A/ymjAZueE4B0L7H136lvf6ufn+fkGaLM+6Myt8+V/Wi1/xJF9/clnOvwnECiKPP+6FOsvV9+dPZDxrtlUurUUeaROHuvxz5+bME/fur5PXmFUqeKMo/FbPV8WWkmbfT8nixDqVNDmfdHI/06RrpvTn3g68RQ6lRQ5pE4e6PjpEUHMr5fHo1uMcJzB5GhzHvi7Ev4bJYJNmazezwQkQLvBQ+Of8Z8Zd+Hx0woNaWOji9zfs9Op4mzn8YW4qPUlDoalHlf6pHs8Jj1odSUenWUeV/M5tjFASj18ccME6HMwxlbjGCf0kutQVVKvTDKPBBnX8LvMJ+CUlPqxVDmoZiHKRfuo9SUenaUeSDNnOzweJ2LUlPq2VDmgTh7N+dJR6kp9eT0HJUy9+Y2PFZzKL3UfkmmAx//YYTKXOgXCIajwS9nP4THak7Fl9rZe0p9Jsrczb5pnHOj1JT6ZJS5m2ZTuHfhsVoSpabUR6PMfYnnPo5SU+qDUea+xDclkVLP86gwK5S5G+27HB6nWJRe6t0FFhGgzEGcfUlhTWlKTak7KHOYaadxzo1SU+q/FbxQXX804JLgyUGpKXVd5ph2MVw5mmaY8ugppS641JS5k0Wmcc6t9FKndrs0Ccr8dZaexjm30ku9u1dY9ijza/xxcOYiPEY5oNQFlJoyv0b3W7m/4ZQ641JT5t3EM41zbpQ6w1JT5te0+0qFxyhnlNo+a+uh8LgkiTJ/lWI3SSu91H4fsdTHS/S9XcqczjTOuVHqhEutH7zk3Q3bZHW5NQFKnWCpKXOTA/aVKhGlTqjUlLlO6tM450apEyg1Za7DZuKHodTdPbujQZnrnLOvVImKL7XOmdhKTZmb1Tgn2FeqRJQ6olJT5jKmcc6NUkdQasrMYnFTotQrllqfSMWXuTIfS5vGObenymy7x7msrLWRwhtNZQx/mNKy2r+oGdIKp+HxLS9mEx6XRVFqSn0uXeVwua2sXOYWpabUp/LbBHOZHU+ZW5SaUh9L+3Sx4qsSWZlblJpSH4pv4rWJtMwtLXjX/aHLCqXeT8eHJyRK5GVu+Tes88OXFUrdT8sVh8eqzCRS5halptS7/Ei2s3fhMSoziZW5RakptWgmnWbUhcem0KS9oQKlLrvUfkZhZR7CY1Jo8lhTjkGQMkutb5+V/r7vJI8yt/giR1ml1vfCw9dfcPIqc4tS519qDX5pxZbwdRecPMvcotT5lpppnJ3kXeYWpc6v1FrdVKuchq+z4JRR5halzqfUWnecaZxfpawytzgR0i81TzA6KbPMLfa+SrfUT87ehK+l5LDia4NSp1VqP5Lt7K/hayg5Kb1/i6DUaZwUTOPsJoX3bRWUOu6Tw78/LEjwVWJ+v6LA3N84TxI9lSj9H9swMb5PUdIzzdI/CWI6WZjG2U1M708SKHUcJw3TOLuJ4X1JEqVe7+TRNE5tiRv+PKVnrfcjG5R6+ZOomcbJSHaQpd+HbFHq5U4mZu/1xNmXP6q3LjxWOAPPP+cvtU5apnEG0fFw5iI8VpiA/3oepZ6l1Kyp3hPKPD9KPW2pmcY5EMq8HEo9TambBQk+hn928aHMy6PU55WafaUGQpnXwyfMaaVmGudAKPP6dA9Y+gSIY0rN3mMDoczxoNSHlZp9pQZCmeNDqYdL3Yw3sK9UT3Troa1tw2OGCFDqbqmZxjkclVlf1909XogMpbZ/tZ84fLd8OJQ5IX7r0spswjexkPhVJ5nGORzKnKiSSu3vBStzqdfNSPZwKHPiSii1Joi0JylzsodDmTORd6nNVqPY+b/O80KZM5Plye7sjV6bHzPgsdRgKHOmcplYoW9H6XGUXpP/njg7Pg6GMmfOP5dN9dPa2bvdk1OPp3gsNZzdsQVkLq1im204m4nBr/1RmdurGBQk3mLrk9dswiJziT0eygw/sKTnuFqHeq3vCevv1d8flrjl99TmEntvKDN66d7rsTK/zP99a/9pe7vvXq+Zj80o9kgoMw6m5W3rQSh/73rri+jsp/Ck6ku9mEBdXP0joT/nkBOv+ZbUDVM4x0OZEbV6+iaX14eEMiNKfvsZZ35e6x4+xVBmREcL9vlN4bi0PiqUGdHQ4yctRlD6d7dPjrP3lBmr0sBaM8jFCiLnRGVuvpACjNLJopFoRc+nw18fo0to///rsZcKXJkty+ZOFMqMU3Rnj/mZW9u9OfAxFjkxlBnn6JaarBbKjClQ6ghCmTElSr1iKDPmQKlXCGXGnCj1gqHMWAKlXiKvCx8Cs6PU80Uz50559g+chVJPH8qMVVHq6UKZEQVKfX4oM6JCqU8PZUaUKPXxocyIGqU+PJQZSaDU46HMSAqlHo725aLMSI5fI6znhC45OibhcQKSUS/U3z2xC811eHyA5GghwNJX89QxCI8LkCy/J1WRpTYPQ/t0AUnTwoFlrTlmtlqqODwOQDY0ulvICDj3yyhHtvfVzt5r7fHw9QLZ0+Wonsl2SpFgtOa49uQKXyNQHL+bxux7UM8XPVvmXhkINJfhCQ2amQ17SwEjHitz2WwO31OilVPf999SZOBIuhSvp4/GsOm72eoKgoX7gAlocobKvexG8P6+/ppPY2BGKpi/367MZrKC+0tpv9nejWa18W0oYEWff3z7nT7F9Yn6mp7dMetJLf7X9ZhJ/w+X0QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACALPwfJcxeJK0fC7EAAAAASUVORK5CYII=';


const services = [
  [57670, 'Quy trình\nkhám bệnh'],
  [59485, 'Kết quả\nkhám bệnh'],
  [61958, 'Đăng nhập\nKIOSK'],
  [59670, 'Đặt lịch\nkhám bệnh'],
  [63628, 'Văn bản\nchờ ký'],
  [59979, 'Kết quả xét\nnghiệm'],
] as const;

const tabs = [
  [59391, 'Tài khoản'], [59485, 'Kết quả'], [59530, 'Trang chủ'],
  [59670, 'Lịch khám'], [58834, 'Chức năng'],
] as const;

const options = [
  [60007, 'Khám BHYT', 'Cần chụp ảnh giấy tờ và chờ bệnh viện duyệt hồ sơ.'],
  [59670, 'Khám dịch vụ / theo yêu cầu', 'Chọn phòng khám và giờ, đặt xong là xong.'],
] as const;

function Icon({ id, size = 24, color = orange }: { id: number; size?: number; color?: string }) {
  return <Image accessible={false} source={{ uri: 'data:image/png;base64,' + icons[id] }}
    style={{ width: size, height: size, tintColor: color }} />;
}

const apiBase = (process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.35:3100/api/v1').replace(/\/+$/, '');
type PortalSession = { clientId?: string; displayName: string; accessToken: string; profileId: string; role: 'PATIENT' | 'DOCTOR'; expiresAt: string | null; generation: number };
const doctorClient = process.env.EXPO_PUBLIC_DOCTOR_CLIENT_ID || process.env.EXPO_PUBLIC_CLIENT_ID;
type Service = { id: string; name: string; departmentName: string; roomId: string | null; priceVnd: number; active: boolean; instructions: string };
type Doctor = { id: string; displayName: string; bio: string };
type Slot = { booked?: boolean; id: string; startsAt: string; endsAt: string };
type Appointment = { id: string; doctorId: string; encounterId?: string | null; confirmedAt?: string | null; patientName: string; serviceName: string; doctorName: string;
  startsAt: string; endsAt: string; amountVnd: number; status: string; version: number; meetingReady: boolean; holdUntil?: string };
type Result = { summary: string; orders: { id: string; name: string; expiresAt: string }[] };
type RequestOptions = { body?: object; key?: string; logout?: boolean };
type Api = <T>(path: string, options?: RequestOptions) => Promise<T>;

class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly code?: string) { super(message); }
}
function messageOf(error: unknown) {
  return error instanceof ApiError ? error.message : 'Không thể kết nối ADEMAX. Kiểm tra mạng và thử lại.';
}
function makeApi(token?: string, expired?: () => void, client = process.env.EXPO_PUBLIC_CLIENT_ID): Api {
  return async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    if (options.key) headers['Idempotency-Key'] = options.key;
    if (options.body) headers['Content-Type'] = 'application/json';
    if (client) headers['X-Client-Id'] = client;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(apiBase + path, {
        method: options.logout ? 'DELETE' : options.body ? 'POST' : 'GET',
        headers, body: options.body ? JSON.stringify(options.body) : undefined,
        signal: controller.signal,
      });
      if (res.status === 401 && token) expired?.();
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const fallback = res.status === 401 ? 'Thông tin đăng nhập không hợp lệ.'
          : res.status === 409 ? 'Lịch đã thay đổi. Vui lòng tải lại.' : 'Yêu cầu thất bại (' + res.status + ').';
        const reason = typeof json?.error?.message === 'string' ? json.error.message : fallback;
        throw new ApiError(reason + (json?.requestId ? ' · ' + json.requestId : ''), res.status, json?.error?.code);
      }
      if (json?.data == null) throw new ApiError('Phản hồi không hợp lệ.', 502);
      return json.data as T;
    } finally { clearTimeout(timer); }
  };
}

const publicApi = makeApi();
export default function Index() {
  const [session, setSession] = useState<PortalSession>();
  const [notice, setNotice] = useState('');
  const expire = useCallback(() => {
    setSession(undefined);
    setNotice('Phiên đã hết hạn. Vui lòng đăng nhập lại.');
  }, []);
  const api = useCallback<Api>((path, opts) => makeApi(session?.accessToken, () => {
    setSession(current => current === session ? undefined : current);
    setNotice('Phiên không còn hợp lệ. Vui lòng đăng nhập lại.');
  }, session?.clientId)(path, opts), [session]);
  useEffect(() => {
    if (!session?.expiresAt) return;
    const deadline = Date.parse(session.expiresAt);
    const check = () => { if (Date.now() >= deadline) expire(); };
    check();
    const timer = setInterval(check, 15000);
    const listener = AppState.addEventListener('change', check);
    return () => { clearInterval(timer); listener.remove(); };
  }, [session, expire]);
  if (!session) return <Login notice={notice} onSuccess={data => { setNotice(''); setSession(data); }} />;
  const logout = async () => {
    try { await api('/sessions/current', { logout: true }); }
    catch { setNotice('Đã thoát trên thiết bị. Không thể xác nhận đăng xuất trên máy chủ.'); }
    setSession(current => current === session ? undefined : current);
  };
  if (session.role === 'DOCTOR') return <DoctorPortal session={session} api={api} logout={logout} expire={expire} />;
  return <HomeScreen patient={session.displayName || session.profileId} api={api} logout={logout} />;
}

function Login({ onSuccess, notice }: { onSuccess: (session: PortalSession) => void; notice: string }) {
  const { top, bottom } = useSafeAreaInsets();
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState('');
  const [patients, setPatients] = useState<{ id: string; displayName: string }[]>([]);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let alive = true;
    setMode('');
    setError('');
    setAccount('');
    setPassword('');
    async function load() {
      const config = await publicApi<{ mode: string }>('/patient-login');
      if (!alive) return;
      if (config.mode === 'DEMO') {
        const items = await publicApi<typeof patients>('/demo/patients');
        if (alive) setPatients(items);
      }
      if (alive) setMode(config.mode);
    }

    load().catch(e => { if (alive) setError(messageOf(e)); });
    return () => { alive = false; };
  }, [retry]);

  async function submit(patientId?: string) {
    if (busy || !mode) return;
    const username = account.trim();
    if (!patientId && (!username || !password)) {
      setError('Vui lòng nhập tài khoản và mật khẩu.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      let clientId = process.env.EXPO_PUBLIC_CLIENT_ID;
      let data: PortalSession;
      if (patientId) {
        data = await publicApi<PortalSession>('/sessions', { body: { patientId } });
      } else {
        // Core accepts separate credential shapes. Only its returned role controls navigation.
        try {
          clientId = doctorClient;
          data = await makeApi(undefined, undefined, clientId)<PortalSession>('/sessions', {
            body: { username, password },
          });
        } catch (e) {
          if (mode !== 'ACCOUNT' || !(e instanceof ApiError) || e.code !== 'INVALID_LOGIN') throw e;
          clientId = process.env.EXPO_PUBLIC_CLIENT_ID;
          data = await publicApi<PortalSession>('/sessions', { body: { patientLogin: username, password } });
        }
      }
      if (!data.accessToken || !data.profileId || (data.role !== 'DOCTOR' && data.role !== 'PATIENT')) {
        setError('Tài khoản không được hỗ trợ trên ứng dụng này.');
        return;
      }
      onSuccess({ ...data, clientId });
    } catch (e) { setPassword(''); setError(messageOf(e)); }
    finally { setBusy(false); }
  }
  return (
    <ScrollView style={login.page} automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled"
      contentContainerStyle={[login.content, { paddingTop: top + 32, paddingBottom: bottom + 32 }]}>
      <View style={login.identity}>
        <Image source={{ uri: logo }} style={{ width: 82, height: 82 }} />
        <Text style={login.name}>BỆNH VIỆN ADEMAX</Text>
      </View>
      <View style={login.panel}>
        <Text style={login.title}>Đăng nhập</Text>
        {!!notice && <Text style={s.hint}>{notice}</Text>}
        {!mode ? <Text style={b.copy}>{error ? 'Không tải được cấu hình.' : 'Đang kết nối…'}</Text> : <>
        {mode === 'DEMO' && <>
          <Text style={login.label}>Chọn bệnh nhân mẫu</Text>
          {patients.map(person => <TouchableOpacity key={person.id} disabled={busy} style={[b.button, { marginTop: 10 }]}
            onPress={() => submit(person.id)}><Text style={b.action}>{person.displayName}</Text></TouchableOpacity>)}
        </>}
        <Text style={login.label}>Tài khoản</Text>
        <TextInput accessibilityLabel="Tài khoản" style={login.input} placeholder="Nhập tài khoản"
          placeholderTextColor="#807976" autoCapitalize="none" autoCorrect={false} autoComplete="username"
          maxLength={128} editable={!busy} value={account} onChangeText={setAccount} />
        <Text style={login.label}>Mật khẩu</Text>
        <TextInput accessibilityLabel="Mật khẩu" style={login.input} placeholder="Nhập mật khẩu"
          placeholderTextColor="#807976" secureTextEntry autoComplete="current-password" autoCapitalize="none"
          autoCorrect={false} maxLength={128} editable={!busy} value={password} onChangeText={setPassword}
          returnKeyType="go" onSubmitEditing={() => submit()} />
          </>}
        {!!error && <Text accessibilityRole="alert" style={login.error}>{error}</Text>}
        {!!mode && <TouchableOpacity accessibilityRole="button" disabled={busy} onPress={() => submit()}
          style={[login.submit, busy && { opacity: 0.65 }]}>
          <Text style={s.brand}>{busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</Text>
        </TouchableOpacity>}
        {!!error && <Action title="Tải lại" onPress={() => setRetry(n => n + 1)} />}
      </View>
    </ScrollView>
  );
}


// D02–D07. Core owns the appointment status and the encounter ID.
function clinicDate(offset: number) {
  const date = vietnamDate(Date.now());
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-');
}

function doctorQueue(rows: Appointment[], doctorId: string) {
  const rank: Record<string, number> = { IN_PROGRESS: 0, CONFIRMED: 1, COMPLETED: 2, CANCELLED: 3, NO_SHOW: 4 };
  return rows.filter(row => row.doctorId === doctorId && Object.hasOwn(rank, row.status))
    .sort((a, b) => rank[a.status] - rank[b.status] ||
      (a.status === 'CONFIRMED' ? Date.parse(b.confirmedAt || '') - Date.parse(a.confirmedAt || '') : 0)
      || Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

// Socket.IO v4 JSON events over Engine.IO WebSocket, with HTTP fallback.
function listenVisits(session: PortalSession, changed: (id: string, version: number) => void, online: (ok: boolean) => void) {
  let stopped = false;
  let socket: WebSocket | undefined;
  let retry: ReturnType<typeof setTimeout>;
  let watchdog: ReturnType<typeof setTimeout>;
  function connect() {
    if (stopped) return;
    const host = apiBase.replace(/^http/, 'ws').replace(/\/api\/v1$/, '');
    try {
      const ws = new WebSocket(host + '/socket.io/?EIO=4&transport=websocket');
      socket = ws;
      const arm = () => {
        clearTimeout(watchdog);
        watchdog = setTimeout(() => ws.close(), 50000);
      };
      arm();
      ws.onmessage = ({ data }) => {
        if (stopped || typeof data !== 'string') return;
        arm();
        if (data === '2') ws.send('3');
        else if (data.startsWith('0')) ws.send('40/events,' + JSON.stringify({ accessToken: session.accessToken, clientId: session.clientId }));
        else if (data.startsWith('40/events,')) online(true);
        else if (data.startsWith('44/events,') || data.startsWith('41/events')) ws.close();
        else if (data.startsWith('42/events,')) {
          try {
            const [name, event] = JSON.parse(data.slice('42/events,'.length));
            if (name === 'appointment.changed' && event?.appointmentId && Number.isFinite(event.version))
              changed(event.appointmentId, event.version);
          } catch { /* Ignore malformed frames. */ }
        }
      };
      ws.onclose = () => {
        clearTimeout(watchdog);
        if (stopped) return;
        online(false);
        retry = setTimeout(connect, 10000);
      };
    } catch { online(false); }
  }
  connect();
  return () => { stopped = true; clearTimeout(retry); clearTimeout(watchdog); socket?.close(); };
}

function DrButton({ label, press, disabled, secondary }: {
  label: string; press: () => void; disabled?: boolean; secondary?: boolean;
}) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={press}
    style={[dr.button, secondary ? dr.outline : dr.orange, disabled && { opacity: 0.48 }]}>
    <Text style={[dr.bold, !secondary && dr.white]}>{label}</Text>
  </TouchableOpacity>;
}

type Draft = { summary: string; labs: string[]; version: number };
function DoctorPortal({ session, api, logout, expire }: {
  session: PortalSession; api: Api; logout: () => Promise<void>; expire: () => void;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [date, setDate] = useState(() => clinicDate(0));
  const [filter, setFilter] = useState('');
  const [rows, setRows] = useState<Appointment[]>([]);
  const [doctorName, setDoctorName] = useState('');
  const [visit, setVisit] = useState<Appointment>();
  const [labs, setLabs] = useState<Service[]>([]);
  const [labError, setLabError] = useState('');
  const [result, setResult] = useState<Result>();
  const [drafts, setDrafts] = useState<Record<string, Draft>>({});
  const [preview, setPreview] = useState(false);
  const [opened, setOpened] = useState(false);
  const [verified, setVerified] = useState(false);
  const [busy, setBusy] = useState(false);
  const [online, setOnline] = useState(false);
  const [syncError, setSyncError] = useState('');
  const [coreError, setCoreError] = useState('Đang kiểm tra Hospital Core…');
  const [error, setError] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [revision, refresh] = useState(0);
  const lock = useRef(false);
  const keys = useRef(new Map<string,string>());
  const versions = useRef(new Map<string,number>());
  const selectedId = visit?.id;
  const displayName = session.displayName?.trim();
  const sessionName = displayName && displayName !== session.profileId ? displayName : '';
  useEffect(() => {
    if (!loaded || doctorName || sessionName) return;
    let active = true;
    async function findName() {
      const services = await api<Service[]>('/services?kind=VISIT');
      for (const service of services) {
        if (!active) return;
        const doctors = await api<Doctor[]>('/doctors?serviceId=' + encode(service.id));
        const name = doctors.find(d => d.id === session.profileId)?.displayName?.trim();
        if (active && name && name !== session.profileId) {
          setDoctorName(name);
          return;
        }
      }
    }
    findName().catch(() => { /* Keep the queue usable if the directory is unavailable. */ });
    return () => { active = false; };
  }, [api, loaded, doctorName, sessionName, session.profileId]);
  const encounter = visit?.encounterId || '';
  const draft = drafts[encounter] || { summary: '', labs: [], version: visit?.version ?? 0 };
  const edit = (patch: Partial<Draft>) => setDrafts(prev => ({ ...prev, [encounter]: { ...draft, ...patch } }));
  const reload = () => refresh(v => v + 1);
  const path = '/appointments/' + encode(selectedId || '');
  const completed = visit?.status === 'COMPLETED';
  const running = visit?.status === 'IN_PROGRESS';
  const waiting = visit?.status === 'CONFIRMED';
  const back = useCallback(() => {
    if (lock.current) return;
    setError('');
    if (preview) setPreview(false);
    else {
      setVisit(undefined); setResult(undefined); setOpened(false); setVerified(false);
    }
  }, [preview]);
  useEffect(() => {
    const handle = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!selectedId) return false;
      back(); return true;
    });
    return () => handle.remove();
  }, [selectedId, back]);

  useEffect(() => {
    let alive = true;
    let syncing = false;
    let queued = false;
    let connected = false;
    let needsRetry = false;
    let checking = false;
    setOnline(false);
    async function sync() {
      if (!alive || lock.current) return;
      if (syncing) { queued = true; return; }
      syncing = true;
      try {
        const list = await api<Appointment[]>('/appointments?date=' + date);
        if (!alive || lock.current) return;
        const ordered = doctorQueue(list, session.profileId);
        const name = ordered.find(a => a.doctorName?.trim() && a.doctorName.trim() !== session.profileId)?.doctorName;
        if (name) setDoctorName(name.trim());
        for (const a of ordered) versions.current.set(a.id, Math.max(a.version, versions.current.get(a.id) || 0));
        setRows(old => ordered.map(a => old.find(r => r.id === a.id && r.version > a.version) || a));
        if (selectedId) {
          const item = await api<Appointment>(path);
          if (!alive || lock.current) return;
          if (item.doctorId !== session.profileId || item.id !== selectedId) throw new ApiError('Lịch không thuộc tài khoản này.', 403);
          setVisit(old => old?.id === item.id && item.version >= old.version ? item : old);
        }
        needsRetry = false;
        setLoaded(true); setSyncError('');
      } catch (e) { needsRetry = true; if (alive) setSyncError(messageOf(e)); }
      finally {
        syncing = false;
        if (queued && alive) { queued = false; void sync(); }
      }
    }
    async function checkCore() {
      if (checking) return;
      checking = true;
      try {
        const status = await makeApi(undefined, undefined, session.clientId)<{ generation: number; ready: boolean }>('/status');
        if (!alive) return;
        if (status.generation !== session.generation) { expire(); return; }
        setCoreError(status.ready ? '' : 'Hospital Core chưa sẵn sàng.');
      } catch (e) { if (alive) setCoreError(messageOf(e)); }
      finally { checking = false; }
    }
    const stop = listenVisits(session, (id, version) => {
      if (version > (versions.current.get(id) || 0)) void sync();
    }, ok => {
      connected = ok; setOnline(ok); void sync();
    });
    void checkCore(); void sync();
    const health = setInterval(checkCore, 5000);
    const timer = setInterval(() => { if ((!connected || needsRetry) && AppState.currentState !== 'background') void sync(); }, 3000);
    const resume = () => { setCoreError('Đang kiểm tra Hospital Core…'); void checkCore(); void sync(); };
    const listener = AppState.addEventListener('change', state => { if (state === 'active') resume(); });
    if (Platform.OS === 'web') window.addEventListener('focus', resume);
    return () => {
      alive = false; stop(); clearInterval(timer); clearInterval(health); listener.remove();
      if (Platform.OS === 'web') window.removeEventListener('focus', resume);
    };
  }, [api, date, selectedId, path, session, expire, revision]);

  useEffect(() => {
    let alive = true;
    if (running) {
      setLabError('');
      api<Service[]>('/services?kind=LAB').then(items => {
        if (alive) setLabs(items.filter(item => item.active !== false));
      }).catch(e => { if (alive) setLabError(messageOf(e)); });
    }
    if (completed) {
      setPreview(false);
      if (encounter) setDrafts(old => {
        if (!old[encounter]) return old;
        const copy = { ...old }; delete copy[encounter]; return copy;
      });
      api<Result>(path + '/result').then(data => {
        if (alive) { setResult(data); setError(''); }
      }).catch(e => { if (alive) setError(messageOf(e)); });
    }
    return () => { alive = false; };
  }, [api, running, completed, encounter, path, revision]);

  async function submit(action: 'meeting' | 'start' | 'complete') {
    if (!visit || lock.current || syncError || coreError) return;
    if (action === 'start' && (!verified || !waiting)) return;
    if (action === 'complete' && (!running || !encounter || !preview || !draft.summary.trim()
      || draft.version !== visit.version || draft.labs.length > 5)) return;
    lock.current = true; setBusy(true); setError('');
    try {
      if (action === 'meeting') {
        const { joinUrl } = await api<{ joinUrl: string }>(path + '/meeting');
        if (!/^(https:\/\/|sips?:)/i.test(joinUrl)) throw new ApiError('Liên kết Cisco không hợp lệ.', 503);
        if (Platform.OS === 'web') {
          const tab = window.open('about:blank', '_blank');
          if (!tab) throw new ApiError('Cho phép cửa sổ bật lên rồi mở lại Cisco.', 503);
          tab.opener = null;
          tab.location.replace(joinUrl);
        } else await Linking.openURL(joinUrl);
        setOpened(true);
        return;
      }
      const endpoint = action === 'start' ? path + '/start' : '/encounters/' + encode(encounter) + '/complete';
      const body = action === 'start' ? { version: visit.version } :
        { version: visit.version, summary: draft.summary.trim(), labServiceIds: draft.labs };
      const identity = JSON.stringify([endpoint, body]);
      const key = keys.current.get(identity) || uuid.v4();
      keys.current.set(identity, key);
      const saved = await api<{ appointment: Appointment; encounterId?: string; result?: Result }>(endpoint, { body, key });
      if (saved.appointment?.id !== selectedId) throw new ApiError('Cần kiểm tra lại trạng thái lịch.', 502);
      setVisit({ ...saved.appointment, encounterId: saved.encounterId || saved.appointment.encounterId });
      setPreview(false);
      if (action === 'complete') setResult(saved.result);
      keys.current.delete(identity);
    } catch (e) {
      setError(messageOf(e));
      setPreview(false);
      if (action === 'start') setVerified(false);
      if (action !== 'meeting') {
        // A lost response may hide a committed start or completion.
        try {
          const latest = await api<Appointment>(path);
          if (latest.id === selectedId && latest.doctorId === session.profileId && latest.version >= visit.version) {
            setVisit(latest);
            if (latest.status === 'COMPLETED' || (action === 'start' && latest.status === 'IN_PROGRESS')) setError('');
          }
        } catch (failure) { setSyncError(messageOf(failure)); }
      }
    } finally {
      lock.current = false; setBusy(false);
      if (action !== 'meeting') reload();
    }
  }

  function changeDay(offset: number) {
    const d = new Date(date + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + offset);
    const next = offset ? d.toISOString().slice(0,10) : clinicDate(0);
    if (next === date) return reload();
    setLoaded(false); setRows([]); setDate(next); setSyncError('');
  }
  const filtered = rows.filter(row => !filter || row.status === filter);
  const title = !visit ? 'Lịch khám' : completed ? 'Hồ sơ đã lưu' : running ?
    (preview ? 'Xác nhận kết quả' : 'Ghi kết quả') : opened ? 'Hội chẩn video' : 'Chi tiết lịch khám';
  const stale = running && draft.version !== visit?.version;
  const blocked = busy || !!syncError || !!coreError;
  const dateText = date.split('-').reverse().join('/');
  return <View style={{ flex: 1, backgroundColor: '#FFF7F1' }}>
    <View style={[dr.orange, { paddingTop: top + 12, paddingBottom: 14 }]}>
      <View style={[dr.wrap, s.row, { gap: 12 }]}>
        <View style={[s.circle, s.logo]}>
          <Image accessibilityLabel="Logo ADEMAX" source={{ uri: logo }} resizeMode="contain"
            style={{ width: 36, height: 36 }} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[dr.bold, dr.white]}>BỆNH VIỆN ADEMAX</Text>
          <Text style={dr.white}>{doctorName || sessionName || 'Bác sĩ'}</Text>
        </View>
        <TouchableOpacity disabled={busy} style={dr.tab} onPress={logout}><Text style={dr.white}>Đăng xuất</Text></TouchableOpacity>
      </View>
    </View>
    <ScrollView key={selectedId ? title : 'queue'} automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled"
      contentContainerStyle={[dr.wrap, { gap: 14, paddingTop: 18, paddingBottom: bottom + 40 }]}>
      <View style={[s.row, { gap: 12 }]}>
        {!!visit && <DrButton secondary label="‹ Quay lại" disabled={busy} press={back} />}
        <Text style={[dr.title, { flex: 1 }]}>{title}</Text>
        <TouchableOpacity disabled={busy} onPress={reload} accessibilityLabel="Tải lại" style={dr.tab}>
          <Text style={{ fontSize: 26, color: orange }}>↻</Text>
        </TouchableOpacity>
      </View>
      {!!(coreError || syncError) && <Text style={login.error}>{coreError || syncError} · Đang đồng bộ lại</Text>}
      {!!error && <Text style={login.error}>{error}</Text>}
      {!visit ? <>
        <View style={dr.panel}>
          <View style={[s.row, { justifyContent: 'space-between' }]}>
            <DrButton secondary label="‹" press={() => changeDay(-1)} />
            <TouchableOpacity onPress={() => changeDay(0)} style={{ alignItems: 'center', gap: 3 }}>
              <Text style={dr.bold}>{dateText}</Text>
              <Text style={dr.accent}>{date === clinicDate(0) ? 'Hôm nay' : 'Về hôm nay'}</Text>
            </TouchableOpacity>
            <DrButton secondary label="›" press={() => changeDay(1)} />
          </View>
          <View style={{ gap: 8 }}>
            {[['','CONFIRMED','IN_PROGRESS'],['COMPLETED','CANCELLED','NO_SHOW']].map(group =>
              <View key={group[0]} style={dr.filterRow}>
                {group.map(code =>
                  <TouchableOpacity key={code} onPress={() => setFilter(code)} accessibilityState={{ selected: filter === code }}
                    style={[dr.filterCell, filter === code && dr.orange]}>
                    <Text numberOfLines={1} adjustsFontSizeToFit style={[dr.filterText, filter === code && dr.white]}>
                      {code ? statusNames[code] : 'Tất cả'} · {code ? rows.filter(r => r.status === code).length : rows.length}
                    </Text>
                  </TouchableOpacity>)}
              </View>)}
          </View>
        </View>
        <Text style={dr.muted}>{online ? '● Trực tuyến' : 'Tự cập nhật mỗi 3 giây'}   ·   {filtered.length} lịch khám</Text>
        {!filtered.length && !syncError && <Text style={dr.muted}>{loaded ? 'Không có lịch phù hợp.' : 'Đang tải lịch…'}</Text>}
        {filtered.map(row => <TouchableOpacity key={row.id} style={dr.panel} onPress={() => {
          setError(''); setVisit(row); setOnline(false);
        }}>
          <View style={[s.row, { justifyContent: 'space-between' }]}>
            <Text style={dr.accent}>{slotLabel(row)}</Text>
            <Text style={dr.badge}>{statusNames[row.status]}</Text>
          </View>
          <Text style={dr.name}>{row.patientName}</Text>
          <Text style={dr.muted}>{row.serviceName}   ›</Text>
        </TouchableOpacity>)}
      </> : <>
        <View style={dr.panel}>
          <Text style={dr.accent}>{statusNames[visit.status]}  ·  {dateText}  ·  {slotLabel(visit)}</Text>
          <Text style={dr.name}>{visit.patientName}</Text>
          <Text style={dr.muted}>{visit.serviceName}</Text>
          <Text style={dr.muted}>{visit.doctorName}</Text>
        </View>
        {(waiting || running) && !preview && <View style={dr.panel}>
          <Text style={dr.bold}>Hội chẩn Cisco</Text>
          <DrButton secondary={running || opened} label={opened || running ? 'Mở lại Cisco' : 'Mở phòng Cisco'}
            disabled={blocked} press={() => submit('meeting')} />
          {waiting && opened && <>
            <TouchableOpacity style={dr.chip} disabled={busy} onPress={() => setVerified(!verified)}>
              <Text style={dr.bold}>{verified ? '☑' : '☐'}  Đã kiểm tra âm thanh và hình ảnh hai chiều với bệnh nhân</Text>
            </TouchableOpacity>
            <DrButton label="Bắt đầu khám" disabled={blocked || !verified} press={() => submit('start')} />
          </>}
        </View>}
        {running && !encounter && <Text style={login.error}>Chưa nhận được mã phiên khám. Hãy tải lại lịch.</Text>}
        {running && !!encounter && <>
          {stale && <DrButton secondary label="Lịch đã cập nhật · Xem lại bản nháp" press={() => {
            setPreview(false); edit({ version: visit.version });
          }} />}
          {!preview ? <>
            <View style={{ flexDirection: width >= 800 ? 'row' : 'column', gap: 14 }}>
              <View style={[dr.panel, width >= 800 && { flex: 1 }]}>
                <Text style={dr.bold}>Kết luận khám *</Text>
                <TextInput style={dr.input} multiline maxLength={2000} textAlignVertical="top" placeholder="Nhập kết quả khám"
                  value={draft.summary} onChangeText={summary => edit({ summary })} />
                <Text style={dr.muted}>{draft.summary.length}/2000</Text>
                <DrButton secondary label="Điền kết quả mẫu" press={() => edit({ summary: 'Đã hoàn tất phiên mẫu' })} />
              </View>
              <View style={[dr.panel, width >= 800 && { flex: 1 }]}>
                <Text style={dr.bold}>Chỉ định xét nghiệm · {draft.labs.length}/5</Text>
                {!!labError && <DrButton secondary label="Tải lại xét nghiệm" press={reload} />}
                {labs.map(item => {
                  const checked = draft.labs.includes(item.id);
                  const disabled = !checked && draft.labs.length >= 5;
                  return <TouchableOpacity key={item.id} disabled={disabled} accessibilityRole="checkbox" accessibilityState={{ checked, disabled }}
                    style={[dr.chip, checked && dr.tint, disabled && { opacity: 0.45 }]}
                    onPress={() => edit({ labs: checked ? draft.labs.filter(id => id !== item.id) : [...draft.labs, item.id] })}>
                    <Text style={checked ? dr.accent : dr.muted}>{checked ? '☑' : '☐'}  {item.name}{item.id === 'L01' ? ' · L01' : ''}</Text>
                  </TouchableOpacity>;
                })}
              </View>
            </View>
            <DrButton label="Xem trước kết quả" disabled={blocked || stale || !draft.summary.trim()} press={() => setPreview(true)} />
          </> : <View style={dr.panel}>
            <Text style={dr.bold}>Kết luận</Text>
            <Text style={dr.muted}>{draft.summary.trim()}</Text>
            <Text style={dr.bold}>Chỉ định xét nghiệm · {draft.labs.length}</Text>
            {draft.labs.map(id => <Text key={id} style={dr.muted}>{labs.find(l => l.id === id)?.name || id}</Text>)}
            <DrButton label={busy ? 'Đang lưu…' : 'Xác nhận và hoàn tất phiên'} disabled={blocked || stale} press={() => submit('complete')} />
            <DrButton secondary disabled={busy} label="Chỉnh sửa" press={back} />
          </View>}
        </>}
        {completed && <View style={dr.panel}>
          {result ? <>
            <Text style={dr.bold}>Kết luận đã lưu</Text>
            <Text selectable style={dr.muted}>{result.summary}</Text>
            <Text style={dr.bold}>Phiếu xét nghiệm · {result.orders.length}</Text>
            {result.orders.map(order => <Text key={order.id} style={dr.muted}>{order.name} · {order.id}</Text>)}
          </> : <DrButton label="Tải kết quả đã lưu" press={reload} />}
          <DrButton secondary label="Về danh sách lịch khám" press={back} />
        </View>}
      </>}
    </ScrollView>
  </View>;
}

const dr = StyleSheet.create({
  wrap: { width: '100%', maxWidth: 960, alignSelf: 'center', paddingHorizontal: 16 },
  panel: { backgroundColor: 'white', borderRadius: 18, padding: 18, gap: 12, borderColor: '#F1DED2', borderWidth: 1 },
  tab: { alignItems: 'center', justifyContent: 'center', minWidth: 48, minHeight: 48, borderRadius: 10, paddingHorizontal: 8 },
  filterRow: { flexDirection: 'row', gap: 8 },
  filterCell: { flex: 1, minWidth: 0, height: 48, paddingHorizontal: 3, justifyContent: 'center', borderRadius: 12, backgroundColor: '#F7F5F3' },
  filterText: { color: gray, fontSize: 13, textAlign: 'center' },
  chip: { borderRadius: 12, backgroundColor: '#F7F5F3', paddingHorizontal: 13, minHeight: 48, justifyContent: 'center', paddingVertical: 8 },
  input: { borderRadius: 12, borderWidth: 1, borderColor: '#D6C7BE', padding: 14, minHeight: 150, fontSize: 16, color: '#292321' },
  title: { fontSize: 22, fontWeight: '700', color: '#292321' },
  name: { fontSize: 18, fontWeight: '700', color: '#292321' },
  bold: { fontSize: 15, fontWeight: '600', color: '#342E2A' },
  muted: { fontSize: 14, lineHeight: 21, color: gray },
  white: { color: 'white', fontWeight: '600' },
  orange: { backgroundColor: orange },
  tint: { backgroundColor: '#FFEBDD' },
  accent: { color: '#B83A0B', fontWeight: '700' },
  badge: { backgroundColor: '#FFF1E6', color: '#A13E16', fontWeight: '600', padding: 8, borderRadius: 8 },
  button: { alignItems: 'center', justifyContent: 'center', minWidth: 48, minHeight: 48, padding: 10, borderRadius: 12 },
  outline: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#DBCBC2' },
});

const login = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#FFF2E9', backgroundImage: 'linear-gradient(165deg, #FFFFFF 12%, #FFF2E9 65%, #FFD6BD 100%)' },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  identity: { alignItems: 'center', gap: 8, marginBottom: 28 },
  name: { fontSize: 20, fontWeight: '800', color: '#BD4013' },
  panel: { width: '100%', maxWidth: 430, backgroundColor: 'white', borderRadius: 22, padding: 24,
    boxShadow: '0 8px 28px rgba(147,59,16,0.09)' },
  title: { fontSize: 24, color: '#292321', fontWeight: '700', textAlign: 'center', marginBottom: 6 },
  label: { fontSize: 15, color: '#342E2A', fontWeight: '600', marginTop: 18, marginBottom: 8 },
  input: { minHeight: 50, paddingHorizontal: 14, borderRadius: 12, borderWidth: 1, borderColor: '#DED6D2', color: '#222', fontSize: 16 },
  error: { marginTop: 12, color: '#AE2315', lineHeight: 20 },
  submit: { marginTop: 22, minHeight: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: orange },
});

function Action({ title, onPress, disabled = false }: { title: string; onPress: () => void; disabled?: boolean }) {
  return <TouchableOpacity accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={[b.button, { marginTop: 10, paddingHorizontal: 8, backgroundColor: 'white', opacity: disabled ? 0.5 : 1 }]}>
    <Text style={[b.action, b.center]}>{title}</Text>
  </TouchableOpacity>;
}

const statusNames: Record<string, string> = {
  PENDING_PAYMENT: 'Đã đặt lịch · Chờ thanh toán', CONFIRMED: 'Đã hẹn',
  CANCELLED: 'Đã hủy', EXPIRED: 'Hết hạn', IN_PROGRESS: 'Đang khám', COMPLETED: 'Đã khám',
  NO_SHOW: 'Vắng mặt',
};
function AppointmentCard({ api, initial }: { api: Api; initial: Appointment }) {
  const [item, update] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [room, setRoom] = useState('');
  const [result, setResult] = useState<Result>();
  const [confirm, setConfirm] = useState<'cancel' | 'pay'>();
  const keys = useRef(new Map<string,string>());
  const lock = useRef(false);
  const path = '/appointments/' + encode(item.id);
  const pending = item.status === 'PENDING_PAYMENT';
  async function run(action: 'pay' | 'cancel' | 'refresh' | 'meeting' | 'result') {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError('');
    setConfirm(undefined);
    setRoom('');
    try {
      if (action === 'meeting') {
        const info = await api<{ joinUrl: string }>(path + '/meeting');
        if (!/^(https?:\/\/|sips?:)/i.test(info.joinUrl)) throw new ApiError('Chưa có liên kết phòng khám được hỗ trợ.', 422);
        setRoom(info.joinUrl);
      } else if (action === 'result') {
        setResult(await api<Result>(path + '/result'));
      } else if (action === 'refresh') {
        update(await api<Appointment>(path));
      } else {
        const operation = action + ':' + item.version;
        const key = keys.current.get(operation) || uuid.v4();
        keys.current.set(operation, key);
        if (action === 'cancel') {
          update(await api<Appointment>(path + '/cancel', { key, body: { version: item.version } }));
        } else {
          const payment = await api<{ appointment: Appointment }>(path + '/payments', { key, body: { outcome: 'SUCCESS' } });
          update(payment.appointment);
        }
      }
    } catch (e) { setError(messageOf(e)); }
    finally { lock.current = false; setBusy(false); }
  }
  return (
    <View style={[s.card, { padding: 16, gap: 5 }]}>
      {item.status === 'CONFIRMED' && <View style={done.check}><Icon id={58826} size={50} color="white" /></View>}
      <Text style={[s.title, b.active, item.status === 'CONFIRMED' && done.title]}>
        {item.status === 'CONFIRMED' ? 'Đặt lịch thành công' : statusNames[item.status] || item.status}
      </Text>
      <Text selectable style={s.hint}>Mã lịch hẹn · {item.id}</Text>
      <Text style={s.title}>{item.serviceName}</Text>
      <Text style={b.copy}>{item.patientName} · {item.doctorName}</Text>
      <Text style={[c.value, { flex: 0 }]}>{bookingDays(new Date(item.startsAt))[0].full} · {slotLabel(item)}</Text>
      <Text style={b.copy}>Phí khám: {money(item.amountVnd)}</Text>
      {pending && !!item.holdUntil && <Text style={b.action}>Hạn thanh toán: {localTime(item.holdUntil)} ngày {bookingDays(new Date(item.holdUntil))[0].full}</Text>}
      {!!error && <Text style={login.error}>{error}</Text>}
      {busy ? <Text style={b.copy}>Đang cập nhật…</Text> : confirm ? (
        <View style={c.notice}>
          <Text style={c.note}>{confirm === 'pay' ? 'Mô phỏng thanh toán thành công trên máy chủ? Không chuyển tiền thật.' : 'Bạn muốn hủy lịch hẹn này?'}</Text>
          <Action title={confirm === 'pay' ? 'Xác nhận mô phỏng' : 'Xác nhận hủy lịch'} onPress={() => run(confirm)} />
          <Action title="Quay lại" onPress={() => setConfirm(undefined)} />
        </View>
      ) : <>
        {pending && <Action title="Thanh toán mô phỏng" onPress={() => setConfirm('pay')} />}
        {(pending || item.status === 'CONFIRMED') && <Action title="Hủy lịch" onPress={() => setConfirm('cancel')} />}
        {item.meetingReady && ['CONFIRMED','IN_PROGRESS'].includes(item.status) && <Action title="Lấy liên kết phòng khám" onPress={() => run('meeting')} />}
        {!!room && <RoomLink roomUrl={room} />}
        {item.status === 'COMPLETED' && <Action title="Xem kết quả" onPress={() => run('result')} />}
        {result && <View style={done.code}>
          <Text selectable style={b.copy}>{result.summary}</Text>
          {result.orders.map(order => <Text key={order.id} style={b.action}>{order.name} · {order.id}</Text>)}
        </View>}
        <Action title="Cập nhật trạng thái" onPress={() => run('refresh')} />
      </>}
    </View>
  );
}

function PatientPanel({ title, api, close, patient, logout }: {
  title: string; api: Api; close: () => void; patient: string; logout: () => void;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const [items, setItems] = useState<Appointment[]>([]);
  const [revision, refresh] = useState(0);
  const [status, setStatus] = useState('Đang tải…');
  const list = title === 'Lịch khám' || title === 'Kết quả';
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => { close(); return true; });
    return () => listener.remove();
  }, [close]);
  useEffect(() => {
    if (!list) return;
    let alive = true;
    setStatus('Đang tải…');
    setItems([]);
    api<Appointment[]>('/appointments').then(rows => {
      if (!alive) return;
      const filtered = rows.filter(row => title !== 'Kết quả' || row.status === 'COMPLETED');
      setItems(filtered.sort((a,b) => Date.parse(b.startsAt) - Date.parse(a.startsAt)));
      setStatus(filtered.length ? '' : 'Chưa có ' + title.toLowerCase() + '.');
    }).catch(e => { if (alive) setStatus(messageOf(e)); });
    return () => { alive = false; };
  }, [api, list, title, revision]);
  return <View style={[b.page, { paddingTop: top }]}>
    <ScrollView contentContainerStyle={b.main}>
      <Text style={[b.heading, { marginBottom: 16 }]}>{title}</Text>
      {list ? <>
        {!!status && <Text style={b.copy}>{status}</Text>}
        {items.map(row => <AppointmentCard api={api} initial={row} key={row.id + ':' + revision} />)}
        <Action title="Tải lại danh sách" onPress={() => refresh(n => n + 1)} />
      </> : title === 'Tài khoản' ? <>
        <Text style={s.title}>{patient}</Text>
        <Action title="Đăng xuất" onPress={logout} />
      </> : <Text style={b.copy}>Chọn Đặt lịch khám bệnh, chọn dịch vụ và bác sĩ, sau đó chọn giờ trống. Sau khi đặt lịch, mở Lịch khám để kiểm tra thanh toán và lấy liên kết phòng khám. Kết quả được hiển thị khi bác sĩ hoàn thành buổi khám.</Text>}
    </ScrollView>
    <View style={[b.footer, { paddingBottom: bottom + 16 }]}><Action title="Về trang chủ" onPress={close} /></View>
  </View>;
}

function activeVisits(rows: Appointment[], now: number) {
  const latest = new Map<string, Appointment>();
  for (const row of rows) {
    const prior = latest.get(row.id);
    if (!prior || row.version >= prior.version) latest.set(row.id, row);
  }
  return Array.from(latest.values()).filter(row =>
    row.status === 'IN_PROGRESS' ||
    (Date.parse(row.endsAt) > now && (row.status === 'CONFIRMED' ||
      (row.status === 'PENDING_PAYMENT' && (!row.holdUntil || Date.parse(row.holdUntil) > now))))
  ).sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

function overlapsVisit(slot: Slot, visits: Appointment[], doctorId: string) {
  return visits.some(visit => visit.doctorId === doctorId && Date.parse(slot.startsAt) < Date.parse(visit.endsAt)
    && Date.parse(slot.endsAt) > Date.parse(visit.startsAt));
}

function mergeBookedSlots(slots: Slot[], visits: Appointment[], doctorId: string): Slot[] {
  const list = slots.map(slot => ({
    ...slot, booked: !!slot.booked || overlapsVisit(slot, visits, doctorId),
  }));
  // /slots may omit reserved times. availableSessions filters by day and sorts the merged list.
  for (const visit of visits) {
    if (visit.doctorId !== doctorId) continue;
    const { startsAt, endsAt } = visit;
    if (list.some(slot => Date.parse(slot.startsAt) === Date.parse(startsAt)
      && Date.parse(slot.endsAt) === Date.parse(endsAt))) continue;
    list.push({ id: 'booked:' + visit.id, startsAt, endsAt, booked: true });
  }
  return list;
}

function RemoteVisit({ api, rows, recentId, onSync }: {
  api: Api; rows: Appointment[]; recentId?: string; onSync: (rows: Appointment[]) => void;
}) {
  const [now, setNow] = useState(Date.now);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    let loading = false;
    async function load() {
      setNow(Date.now());
      if (loading) return;
      loading = true;
      try {
        const list = await api<Appointment[]>('/appointments');
        if (!active) return;
        if (!Array.isArray(list)) throw new Error('Invalid appointments');
        if (recentId && !list.some(row => row.id === recentId)) {
          try {
            const detail = await api<Appointment>('/appointments/' + encode(recentId));
            if (detail.id === recentId) list.push(detail);
          } catch (e) {
            if (!(e instanceof ApiError && e.status === 404)) throw e;
          }
        }
        if (!active) return;
        onSync(list);
        setError(false);
        setNow(Date.now());
      } catch {
        if (active) setError(true);
      } finally { loading = false; }
    }
    void load();
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') void load();
    });
    const timer = setInterval(() => {
      if (AppState.currentState === 'active') void load();
    }, 60000);
    return () => { active = false; listener.remove(); clearInterval(timer); };
  }, [api, recentId, onSync, retry]);

  const visits = activeVisits(rows, now);
  if (!visits.length && !error) return null;
  return <View style={[s.card, { padding: 16 }]}>
    <Text style={s.title}>Lịch khám từ xa</Text>
    {visits.map((visit, index) => (
      <View key={visit.id} style={index ? { borderTopWidth: 1, borderColor: '#eee', marginTop: 12 } : undefined}>
        <View style={[s.row, { gap: 8, marginTop: 12 }]}>
          <Icon id={59670} size={20} />
          <Text style={c.value}>{bookingDays(new Date(visit.startsAt))[0].full} · {slotLabel(visit)}</Text>
        </View>
        <Text style={[s.hint, { marginTop: 6 }]}>{visit.serviceName} · {visit.doctorName}</Text>
        <ReceiptRoom key={visit.status + ':' + visit.meetingReady} api={api} appointment={visit} />
      </View>
    ))}
    {error && <Action title="Chưa đồng bộ được lịch · Thử lại" onPress={() => setRetry(n => n + 1)} />}
  </View>;
}

function HomeScreen({ patient, api, logout }: { patient: string; api: Api; logout: () => Promise<void> }) {
  const [panel, setPanel] = useState('');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [recentId, setRecentId] = useState<string>();
  function rememberBooking(saved: Appointment) {
    setRecentId(saved.id);
    setAppointments(rows => [saved, ...rows.filter(row => row.id !== saved.id)]);
  }
  const [leaving, setLeaving] = useState(false);
  const navigate = (id: number) => {
    if (id === 59670) setOpen(true);
    else if (id === 59485 || id === 59979) setPanel('Kết quả');
    else if (id === 59391) setPanel('Tài khoản');
    else if (id === 58834 || id === 57670) setPanel('Hướng dẫn');
  };
  const [step, setStep] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number>();
  const [logoFailed, setLogoFailed] = useState(false);
  const { top, bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const small = width < 370;
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open && !step) return;
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      if (step) setStep(step === 4 ? 3 : step === 3 ? 2 : step === 2 ? 1 : 0);
      else setOpen(false);
      return true;
    });
    return () => back.remove();
  }, [open, step]);
  if (panel) return <PatientPanel api={api} title={panel} patient={patient} close={() => setPanel('')}
    logout={() => { if (!leaving) { setLeaving(true); void logout(); } }} />;
  if (step) {
    return <Booking onSaved={rememberBooking} onTimeout={() => setStep(2)} api={api} patient={patient} step={step} back={() => setStep(step === 4 ? 3 : step === 3 ? 2 : step === 2 ? 1 : 0)}
      exit={() => { setStep(0); close(); }} next={() => setStep(step === 1 ? 2 : step === 2 ? 3 : 4)} />;
  }

  return (
    <View style={s.root}>
      <View style={s.flex} accessibilityElementsHidden={open}
        importantForAccessibility={open ? 'no-hide-descendants' : 'auto'}>
        <View style={{ height: top, backgroundColor: orange }} />
        <ScrollView showsVerticalScrollIndicator={false} scrollEnabled={!open}
          contentContainerStyle={s.content} contentInsetAdjustmentBehavior="never">
          <View style={s.headerBg} />
          <View style={[s.row, s.header, { gap: small ? 6 : 10 }]}>
            <View style={[s.circle, s.logo]}>
              {logoFailed ? <Icon id={57670} /> :
                <Image accessibilityLabel="Bệnh viện ADEMAX" source={{ uri: logo }} onError={() => setLogoFailed(true)}
                  style={{ width: 36, height: 36 }} />}
            </View>
            <View style={s.flex}>
              <Text numberOfLines={1} adjustsFontSizeToFit style={s.brand}>BỆNH VIỆN ADEMAX</Text>
              <Text numberOfLines={1} adjustsFontSizeToFit style={s.hello}>XIN CHÀO: {patient.toUpperCase()}</Text>
            </View>
            <View style={[s.row, { gap: small ? 10 : 22 }]}>
              <TouchableOpacity accessibilityLabel="Lịch khám" onPress={() => setPanel('Lịch khám')}><Icon id={59670} color="white" /></TouchableOpacity>
              <TouchableOpacity accessibilityLabel="Tài khoản" onPress={() => setPanel('Tài khoản')}><Icon id={59391} color="white" /></TouchableOpacity>
            </View>
          </View>

          <View style={[s.card, { paddingHorizontal: 8 }]}>
            <View style={s.grid}>
              {services.map(([id, label]) => (
                <TouchableOpacity key={id} style={[s.tile, (id === 61958 || id === 63628) && { opacity: 0.42 }]}
                  disabled={id === 61958 || id === 63628} accessibilityRole="button"
                  onPress={() => navigate(id)}>
                  <View style={s.circle}><Icon id={id} /></View>
                  <Text style={[s.label, small && { fontSize: 12 }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TouchableOpacity style={[s.row, s.more]} onPress={() => setPanel('Lịch khám')}>
              <Text style={s.moreText}>Xem lịch đã đặt</Text><Icon id={58828} />
            </TouchableOpacity>
          </View>

          <RemoteVisit api={api} rows={appointments} recentId={recentId} onSync={setAppointments} />

          <View style={s.bannerRow}>
            {[-1, 0, 1].map(i => (
              <View key={i} style={[s.banner, i !== 0 && { position: 'absolute',
                left: i === -1 ? '-81%' : '98%' }]}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <View style={[s.logo, { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' }]}>
                    <Image accessibilityLabel="Bệnh viện ADEMAX" source={{ uri: logo }} style={{ width: 66, height: 66 }} />
                  </View>
                  <Text style={s.brand}>BỆNH VIỆN ADEMAX</Text>
                </View>
                <View style={s.caption}>
                  <Text style={s.brand}>Hotline hỗ trợ</Text>
                  <Text style={s.hotline}>Gọi ngay 1900 xxxxxx khi cần hỗ trợ y tế</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={[s.row, s.tabs, { paddingBottom: bottom + 8 }]}>
          {tabs.map(([id, label]) => {
            const active = id === 59530;
            return (
              <TouchableOpacity key={id} style={[s.flex, s.tile]} onPress={() => id === 59670 ? setPanel('Lịch khám') : navigate(id)}>
                <View style={[s.tabIcon, active && { backgroundColor: orange }]}>
                  <Icon id={id} color={active ? 'white' : gray} />
                </View>
                <Text adjustsFontSizeToFit numberOfLines={1}
                  style={[s.label, { color: active ? orange : gray, fontSize: small ? 11 : 13 }]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {open && (
        <View style={s.overlay} accessibilityViewIsModal onAccessibilityEscape={close}>
          <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1}
            accessibilityLabel="Đóng bảng chọn" accessibilityRole="button" onPress={close} />
          <View style={s.sheet}>
            <TouchableOpacity onPress={close} accessibilityRole="button" accessibilityLabel="Đóng"
              style={s.handleArea}><View style={s.handle} /></TouchableOpacity>
            <ScrollView bounces={false} contentContainerStyle={{ paddingBottom: bottom + 20 }}>
              <Text style={s.question}>Bạn khám theo diện nào?</Text>
              <Text style={[s.hint, { marginTop: 7, marginBottom: 5 }]}>
                Chọn đúng diện để bệnh viện chuẩn bị đúng thủ tục cho bạn.
              </Text>
              {options.map(([id, title, description]) => (
                <TouchableOpacity key={id} accessibilityRole="radio" disabled={id !== 59670}
                  accessibilityState={{ checked: selected === id }}
                  onPress={() => {
                    setSelected(id);
                    if (id === 59670) setStep(1);
                  }}
                  style={[s.row, s.option, selected === id && { borderColor: orange }]}>
                  <View style={s.badge}><Icon id={id} /></View>
                  <View style={s.flex}>
                    <Text style={[s.question, { fontSize: small ? 15 : 16 }]}>{title}</Text>
                    <Text style={[s.hint, { marginTop: 4 }]}>{id === 59670 ? 'Chọn dịch vụ, bác sĩ và giờ trống.' : 'Chưa hỗ trợ trên hệ thống này.'}</Text>
                  </View>
                  <Icon id={58828} color={selected === id ? orange : '#aaa'} />
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
}

const demoQr = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAK4AAACuCAYAAACvDDbuAAADlklEQVR4Ae3Bga3FWhEEwZ6V8095eAEckIxsfPfTVekfpGUGaaFBWmiQFhqkhQZpoUFaaJAWGqSFBmmhQVpokBYapIUGaaFBWmiQFhqkhQZpoUFaaJAWGqSFBmmhQVpokBa6eFkSNmjLF5Jw0paTJGzQljcN0kKDtNAgLTRICw3SQhcfacsXkvCmJJy05U1t+UISvjBICw3SQoO00CAtNEgLXfyYJDyhLb8kCV9IwhPa8ksGaaFBWmiQFhqkhQZpoQv9R0k4acsdbTlJgu4bpIUGaaFBWmiQFhqkhS70X0nCSVv0vkFaaJAWGqSFBmmhQVro4se05Ze05SQJdyThpC1vass/0SAtNEgLDdJCg7TQIC108ZEkbJCEk7acJOGkLSdJOGnLHUn4fzJICw3SQoO00CAtNEgLpX+QlhmkhQZpoUFaaJAWGqSFLl6WhDva8oQkPKEtT0jCSVvelIQ72rLBIC00SAsN0kKDtNAgLXTxkbacJOEJbXlCEu5oyx1JeEJbnpCEk7acJOGkLW8apIUGaaFBWmiQFhqkhdI/vCgJd7TlCUm4oy13JOGOtpwk4aQtX0jCHW35wiAtNEgLDdJCg7TQIC108bK2nCThCUm4oy13JOGkLSdJOEnCHUk4acsTkrDZIC00SAsN0kKDtNAgLZT+4QNJeEJbTpLwhLY8IQn/T9rypkFaaJAWGqSFBmmhQVoo/YP+rSQ8oS0nSbijLXck4Qlt+SWDtNAgLTRICw3SQoO00MXLkrBBW+5oy0kSTpJw0paTJNyRhJO2nCThjiSctOULg7TQIC00SAsN0kKDtNDFR9ryhSS8qS1vSsJJW06S8E80SAsN0kKDtNAgLTRIC138mCQ8oS1PaMtJEk7acpKEk7actOWOJNzRlpMknLTlJAknbXnTIC00SAsN0kKDtNAgLXShRyXhpC0nSXhTW06ScNKWO9ryhUFaaJAWGqSFBmmhQVroQv8TSbijLSdJOGnLSRJO2nKShCe05U2DtNAgLTRICw3SQoO00MWPacsvScIdbTlJwklbTpJw0paTJJy05SQJd7TllwzSQoO00CAtNEgLDdJCFx9JwmZtOUnCE9rypracJOEkCSdt+cIgLTRICw3SQoO00CAtlP5BWmaQFhqkhQZpoUFaaJAWGqSFBmmhQVpokBYapIUGaaFBWmiQFhqkhQZpoUFaaJAWGqSFBmmhQVpokBYapIUGaaF/AVNgAHPLG+D5AAAAAElFTkSuQmCC';
const stages = ['Thành viên', 'Phương thức', 'Lịch khám', 'Xác nhận'];


const facilities = [{ name: 'Phòng khám từ xa', address: '' }];
const methods = [
  { icon: 61705, name: 'Theo chuyên khoa', subject: 'chuyên khoa', detail: 'Tìm bác sĩ theo chuyên khoa' },
  { icon: 61702, name: 'Theo bác sĩ', subject: 'bác sĩ', detail: 'Chọn bác sĩ mong muốn' },
  { icon: 0, name: 'Theo phòng khám', subject: 'phòng khám', detail: 'Chọn phòng khám mong muốn' },
];

type Method = typeof methods[number];
type Choice = { name: string; detail: string; degree: string; doctor: Doctor; service: Service };
const money = (value: number) => value.toLocaleString('vi-VN') + ' VNĐ';
const encode = encodeURIComponent;

function normalizeSearch(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
}

async function loadChoices(api: Api, method: Method, active: () => boolean) {
  const catalog = await api<Service[]>('/services?kind=VISIT');
  const services = catalog.filter(item => item.active && (method.subject !== 'phòng khám' || item.roomId));
  const choices: Choice[] = [];
  for (let i = 0; i < services.length && active(); i += 4) {
    const groups = await Promise.all(services.slice(i, i + 4).map(async service => {
      const doctors = await api<Doctor[]>('/doctors?serviceId=' + encode(service.id));
      return doctors.map(doctor => ({
        doctor, service,
        name: method.subject === 'bác sĩ' ? doctor.displayName : method.subject === 'phòng khám'
          ? 'Phòng ' + service.roomId : service.departmentName,
        degree: method.subject === 'bác sĩ' ? service.departmentName : doctor.displayName,
        detail: service.name + ' · ' + money(service.priceVnd),
      }));
    }));
    choices.push(...groups.flat());
  }
  return choices;
}

function MethodSheet({ api, item, selected, close, choose }: {
  api: Api; item: Method; selected?: Choice; close: () => void; choose: (choice: Choice) => void;
}) {
  const { bottom } = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [revision, setRevision] = useState(0);
  const specialty = item.subject === 'chuyên khoa';
  const term = normalizeSearch(query);
  const [rows, setRows] = useState<Choice[]>([]);
  const [status, setStatus] = useState('Đang tải…');
  useEffect(() => {
    let active = true;
    setStatus('Đang tải…');
    setRows([]);
    loadChoices(api, item, () => active).then(list => {
      if (active) { setRows(list); setStatus(''); }
    }).catch(e => { if (active) setStatus(messageOf(e)); });
    return () => { active = false; };
  }, [item, api, revision]);
  const results = rows.filter(row =>
    normalizeSearch([row.name, row.degree, row.detail].join(' ')).includes(term));

  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => listener.remove();
  }, [close]);

  return (
    <View style={[s.overlay, { backgroundColor: 'rgba(0,0,0,0.54)' }]}
      accessibilityViewIsModal onAccessibilityEscape={close}>
      <TouchableOpacity style={StyleSheet.absoluteFill} accessibilityLabel="Đóng danh sách"
        accessibilityRole="button" activeOpacity={1} onPress={close} />
      <View style={[s.sheet, { height: '80%', paddingHorizontal: 0 }]}>
        <View style={[s.handle, { alignSelf: 'center', marginVertical: 8 }]} />
        <View style={[s.row, b.facilityHeader, { gap: 8 }]}>
          {item.icon ? <Icon id={item.icon} /> : <View style={b.door}><View style={b.knob} /></View>}
          <Text style={[s.title, s.flex, { fontSize: 20 }]} adjustsFontSizeToFit numberOfLines={1}>
            Chọn {item.subject}
          </Text>
          {!specialty && (
            <TouchableOpacity accessibilityRole="button" accessibilityLabel="Làm mới danh sách"
              style={b.tool} onPress={() => { setQuery(''); setRevision(v => v + 1); }}>
              <Icon id={58837} color="#222" />
            </TouchableOpacity>
          )}
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Đóng" style={b.tool} onPress={close}>
            <Text style={{ fontSize: 28, color: '#222' }}>×</Text>
          </TouchableOpacity>
        </View>
        <View style={[s.row, b.search]}>
          <Icon id={59574} />
          <TextInput style={[s.flex, { fontSize: 16, color: '#222', minHeight: 46 }]}
            placeholder={'Tìm kiếm ' + item.subject + '...'} placeholderTextColor="#514e58"
            accessibilityLabel={'Tìm kiếm ' + item.subject} autoCorrect={false} returnKeyType="search"
            value={query} onChangeText={setQuery} />
        </View>
        <ScrollView key={revision + ':' + term} keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: bottom + 16 }}>
          {!!status && <Text style={b.copy}>{status}</Text>}
          {!!status && status !== 'Đang tải…' && <Action title="Thử lại" onPress={() => setRevision(n => n + 1)} />}
          {!status && !results.length && <Text style={b.copy}>Không tìm thấy {item.subject} phù hợp.</Text>}
          {results.map(row => {
            const active = selected?.doctor.id === row.doctor.id && selected.service.id === row.service.id;
            return (
              <TouchableOpacity key={JSON.stringify([row.service.id, row.doctor.id])} accessibilityRole="radio" accessibilityState={{ checked: active }}
                style={[s.row, b.result, active && { backgroundColor: '#FFF6EF' }]} onPress={() => choose(row)}>
                {!specialty && <View style={s.circle}>
                  {item.icon ? <Icon id={item.icon} /> : <View style={b.door}><View style={b.knob} /></View>}
                </View>}
                <View style={s.flex}>
                  <Text style={[s.question, { marginBottom: 6 }]}>{row.name}</Text>
                  {!!row.degree && <Text style={b.copy}>{row.degree}</Text>}
                  <Text style={[b.copy, !specialty && { color: '#B83B10', fontSize: 13.5 }]}>{row.detail}</Text>
                </View>
                <Icon id={active ? 58826 : 58828} color={active ? orange : '#aaa'} />
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

// Server timestamps are UTC. Display and query dates in Vietnam time.
function vietnamDate(ms: number) {
  const d = new Date(ms + 7 * 3600000);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}
function bookingDays(now: Date) {
  const today = vietnamDate(now.getTime());
  return Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    return {
      label: ['Hôm nay','Ngày mai'][i] ?? ['CN','T2','T3','T4','T5','T6','T7'][d.getDay()],
      short: d.getDate() + '/' + (d.getMonth() + 1),
      full: [pad(d.getDate()), pad(d.getMonth() + 1), d.getFullYear()].join('/'),
    };
  });
}
function localTime(iso: string) {
  return new Date(Date.parse(iso) + 7 * 3600000).toISOString().slice(11,16);
}
function slotLabel(slot: { startsAt: string; endsAt: string }) {
  return localTime(slot.startsAt) + ' - ' + localTime(slot.endsAt);
}
function availableSessions(slots: Slot[], date: string, now: Date) {
  const times = slots.filter(slot => slot.id && Date.parse(slot.startsAt) > now.getTime()
    && Date.parse(slot.endsAt) > Date.parse(slot.startsAt)
    && bookingDays(new Date(slot.startsAt))[0].full === date)
    .sort((a,b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
    .map(slot => ({ ...slot, label: slotLabel(slot), from: localTime(slot.startsAt) }));
  return [
    { label: 'Buổi sáng', times: times.filter(t => t.from < '12:00') },
    { label: 'Buổi chiều', times: times.filter(t => t.from >= '13:30' && t.from < '17:00' && localTime(t.endsAt) <= '17:00') },
    { label: 'Buổi tối', times: times.filter(t => t.from >= '18:00') },
  ].filter(group => group.times.length);
}
function fetchSlots(api: Api, choice: Choice, date: string) {
  return api<Slot[]>('/slots?doctorId=' + encode(choice.doctor.id) + '&serviceId=' + encode(choice.service.id)
    + '&date=' + date.split('/').reverse().join('-'));
}


function ClockIcon({ color = 'white', size = 20 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size, borderWidth: size / 11, borderColor: color }}>
      <View style={{ left: '45%', top: '15%', width: size / 12, height: '39%', backgroundColor: color }} />
      <View style={{ position: 'absolute', left: '45%', top: '53%', width: '33%', height: size / 12,
        backgroundColor: color, transform: [{ rotate: '30deg' }] }} />
    </View>
  );
}

function RefreshHours({ loading, refresh }: { loading: boolean; refresh: () => void }) {
  const [angle, setAngle] = useState(0);
  useEffect(() => {
    if (!loading) return;
    const timer = setInterval(() => setAngle(value => (value + 15) % 360), 35);
    return () => clearInterval(timer);
  }, [loading]);

  return (
    <TouchableOpacity accessibilityRole="button" accessibilityLabel="Load lại giờ"
      accessibilityState={{ busy: loading, disabled: loading }} disabled={loading}
      onPress={refresh} style={{ alignItems: 'center', paddingVertical: 4, gap: 2 }}>
      <View style={{ width: 34, height: 34, alignItems: 'center', justifyContent: 'center' }}>
        <View style={[StyleSheet.absoluteFill, { transform: [{ rotate: (loading ? angle : 0) + 'deg' }] }]}>
          <Icon id={58837} size={34} />
        </View>
        <ClockIcon size={14} color={orange} />
      </View>
      <Text style={{ fontSize: 12, color: '#B83B10', fontWeight: '600' }}>Load lại giờ</Text>
    </TouchableOpacity>
  );
}

function TimeSheet({ date, facility, choice, time, close, select, available, loading, problem, refresh }: {
  loading: boolean; problem: string; refresh: () => void;
  available: ReturnType<typeof availableSessions>;
  date: string; facility: string; choice: Choice; time?: string; close: () => void; select: (slot: Slot) => void;
}) {
  const { bottom } = useSafeAreaInsets();
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      close();
      return true;
    });
    return () => listener.remove();
  }, [close]);

  return (
    <View style={[s.overlay, { backgroundColor: 'rgba(0,0,0,0.54)' }]} accessibilityViewIsModal onAccessibilityEscape={close}>
      <TouchableOpacity style={StyleSheet.absoluteFill} accessibilityLabel="Đóng bảng giờ khám" onPress={close} />
      <View style={[s.sheet, { height: '84.5%', paddingHorizontal: 0, overflow: 'hidden' }]}>
        <View style={[s.row, { minHeight: 88, backgroundColor: orange, paddingHorizontal: 21, gap: 14 }]}>
          <ClockIcon />
          <View style={s.flex}>
            <Text style={[s.brand, { fontSize: 18 }]}>Chọn giờ khám</Text>
            <Text style={{ color: 'white', marginTop: 4 }}>Ngày: {date}</Text>
          </View>
          <TouchableOpacity onPress={close} style={b.tool} accessibilityRole="button" accessibilityLabel="Đóng">
            <Text style={{ fontSize: 28, color: 'white' }}>×</Text>
          </TouchableOpacity>
        </View>
        <View style={{ paddingHorizontal: 16 }}>
          {!!problem && <Text accessibilityRole="alert" style={login.error}>{problem}</Text>}
        </View>
        <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: bottom + 24 }}>
          <View style={[s.row, b.location]}>
            <Icon id={57544} size={20} /><Text style={[s.title, b.active, s.flex]}>{facility}</Text>
          </View>
          <View style={[s.row, { marginHorizontal: 14, marginTop: 12, gap: 8 }]}>
            <Icon id={57670} size={18} color="#777" />
            <Text style={[b.copy, s.flex, { fontWeight: '600' }]}>{choice.name}
              <Text style={{ color: orange, fontWeight: '400' }}>  •  {choice.detail}</Text>
            </Text>
          </View>
          <View style={[s.row, { justifyContent: 'space-between', marginVertical: 8 }]}>
            <Text style={{ color: '#ad5012', fontWeight: '600' }}>{available[0]?.label ?? 'Giờ khám'}</Text>
            <RefreshHours loading={loading} refresh={refresh} />
          </View>
          {!loading && !problem && !available.length && (
            <Text style={[b.copy, b.center, { marginVertical: 28 }]}>
              Không còn giờ trống. Vui lòng chọn ngày khác.
            </Text>
          )}
          {available.map((session, index) => (
            <View key={session.label}>
              {index > 0 && <Text style={{ color: '#ad5012', marginTop: 16, marginBottom: 10, fontWeight: '600' }}>{session.label}</Text>}
              <View style={[s.row, { flexWrap: 'wrap', columnGap: '2.6%', rowGap: 8 }]}>
                {session.times.map(slot => {
                  const selected = time === slot.label;
                  return (
                    <TouchableOpacity key={slot.id} accessibilityRole="button"
                      disabled={slot.booked} accessibilityState={{ selected, disabled: slot.booked }} onPress={() => select(slot)}
                      style={[b.slot, selected && b.chosen, slot.booked && b.bookedSlot]}>
                      <View style={[s.row, { gap: 5 }]}>
                        <ClockIcon size={13} color={selected ? 'white' : gray} />
                        <Text numberOfLines={1} adjustsFontSizeToFit
                          style={{ fontSize: 14, fontWeight: '600', color: selected ? 'white' : '#222' }}>
                          {slot.label}
                        </Text>
                      </View>
                      {slot.booked && <Text style={b.bookedLabel}>Đã được đặt</Text>}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

function ReceiptRoom({ api, appointment }: { api: Api; appointment: Appointment }) {
  const [url, setUrl] = useState('https://phongkhamtuxa.com');
  useEffect(() => {
    if (!appointment.meetingReady || appointment.status === 'PENDING_PAYMENT') return;
    let active = true;
    api<{ joinUrl: string }>('/appointments/' + encode(appointment.id) + '/meeting')
      .then(info => {
        if (active && /^(https?:\/\/|sips?:)/i.test(info.joinUrl)) setUrl(info.joinUrl);
      })
      .catch(() => { /* Giữ liên kết chung nếu chưa lấy được phòng riêng. */ });
    return () => { active = false; };
  }, [appointment, api]);
  return <RoomLink roomUrl={url} />;
}

function RoomLink({ roomUrl }: { roomUrl: string }) {
  const roomDomain = roomUrl.replace(/^https?:\/\//i, '').split(/[/?#]/)[0];
  const [message, setMessage] = useState('');
  async function copyLink() {
    try {
      if (Platform.OS === 'web') {
        await navigator.clipboard.writeText(roomUrl);
      } else {
        Clipboard.setString(roomUrl);
      }
      setMessage('');
    } catch {
      setMessage('Không thể tự động sao chép. Hãy chọn địa chỉ để sao chép.');
    }
  }

  return (
    <>
      <View style={[s.row, { gap: 6 }]}>
        <Text selectable accessibilityRole="link" style={done.domain}
          onPress={() => Linking.openURL(roomUrl).catch(() => setMessage('Không thể mở liên kết.'))}>
          {roomDomain}
        </Text>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Sao chép liên kết phòng khám"
          onPress={copyLink} style={done.copyButton}>
          <View style={done.copyBack} />
          <View style={done.copyFront} />
        </TouchableOpacity>
      </View>
      {!!message && <Text accessibilityLiveRegion="polite" style={done.feedback}>{message}</Text>}
    </>
  );
}

const paymentWindow = 5 * 60 * 1000;

function secondsLeft(deadline: number) {
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

function PaymentCountdown({ deadline, expire }: { deadline: number; expire: () => void }) {
  const [remaining, setRemaining] = useState(() => secondsLeft(deadline));
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      clearTimeout(timer);
      const left = secondsLeft(deadline);
      setRemaining(left);
      if (!left) {
        expire();
        return;
      }
      timer = setTimeout(tick, Math.max(1, deadline - Date.now() - (left - 1) * 1000));
    };
    tick();
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') tick();
    });
    return () => { clearTimeout(timer); listener.remove(); };
  }, [deadline, expire]);

  return (
    <View style={{ alignItems: 'center', gap: 4 }}>
      <Text style={s.hint}>Thời gian thanh toán còn lại</Text>
      <Text style={[c.timer, remaining <= 60 && { color: '#B42318' }]}>
        {pad(Math.floor(remaining / 60))}:{pad(remaining % 60)}
      </Text>
    </View>
  );
}

async function confirmDemoPayment(api: Api, saved: Appointment, keys: Map<string, string>) {
  const path = '/appointments/' + encode(saved.id);
  const retry = keys.get(saved.id);
  let current = retry ? await api<Appointment>(path) : saved;
  if (current.id !== saved.id) throw new ApiError('Không xác định được lịch vừa đặt.', 502);
  if (current.status === 'PENDING_PAYMENT') {
    const key = retry || uuid.v4();
    keys.set(saved.id, key);
    try {
      const payment = await api<{ appointment: Appointment }>(path + '/payments', {
        key, body: { outcome: 'SUCCESS' },
      });
      current = payment.appointment;
    } catch (e) {
      // A timeout can occur after Core has already confirmed the payment.
      current = await api<Appointment>(path);
      if (current.status === 'PENDING_PAYMENT') throw new ApiError(messageOf(e), 502);
    }
  }
  if (current?.id === saved.id && ['CANCELLED', 'EXPIRED'].includes(current.status)) {
    throw new ApiError('Lịch đã hết hạn hoặc bị hủy.', 409);
  }
  if (current?.id !== saved.id || current.status !== 'CONFIRMED') {
    throw new ApiError('Chưa xác nhận được thanh toán mô phỏng. Kiểm tra mục Lịch khám.', 502);
  }
  return current;
}

function Booking({ api, patient, step, back, next, exit, onTimeout, onSaved }: {
  onSaved: (appointment: Appointment) => void;
  onTimeout: () => void;
  api: Api; patient: string;
  step: 1 | 2 | 3 | 4; back: () => void; next: () => void; exit: () => void;
}) {
  const { top, bottom } = useSafeAreaInsets();
  const member = step === 1;
  const [picker, setPicker] = useState(false);
  const [facility, setFacility] = useState<typeof facilities[number]>();
  const [method, setMethod] = useState<Method>();
  const [pending, setPending] = useState<Method>();
  const [choice, setChoice] = useState<Choice>();
  const [days, setDays] = useState(() => bookingDays(new Date()));
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState<Slot>();
  const time = slot && slotLabel(slot);
  const [problem, setProblem] = useState('');
  const [scheduleNotice, setScheduleNotice] = useState('');
  const [revision, reload] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const locked = useRef(false);
  const holdKeys = useRef(new Map<string,string>());
  const paymentKeys = useRef(new Map<string,string>());
  const createdVisits = useRef(new Map<string, Appointment>());
  const [review, setReview] = useState(false);
  const [confirmed, setConfirmed] = useState<Appointment>();
  const [showTimes, setShowTimes] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const date = days[day].full;
  // Each selection or refresh has its own request, even when returning to the same date.
  const request = useMemo(() => step === 3 && choice ? { api, choice, date, revision } : null,
    [api, choice, date, step, revision]);
  const [result, setResult] = useState<{ request: NonNullable<typeof request>; slots: Slot[]; error: string }>();
  const [slowRequest, setSlowRequest] = useState<typeof request>(null);
  const currentResult = request && result?.request === request ? result : undefined;
  const loading = !!request && !currentResult;
  const schedule = currentResult?.slots ?? [];
  const scheduleError = currentResult?.error ?? '';
  const available = availableSessions(schedule, date, now);
  const canPickTime = available.some(group => group.times.some(item => !item.booked));
  const noSlots = !!currentResult && !scheduleError && !canPickTime;

  useEffect(() => {
    if (!request) return;
    let alive = true;
    const hintTimer = setTimeout(() => setSlowRequest(request), 500);
    setProblem('');
    Promise.all([
      fetchSlots(request.api, request.choice, request.date),
      request.api<Appointment[]>('/appointments'),
    ]).then(([slots, rows]) => {
      if (!alive) return;
      if (!Array.isArray(slots) || !Array.isArray(rows)) throw new ApiError('Danh sách giờ khám không hợp lệ.', 502);
      setNow(new Date());
      const visits = activeVisits(rows, Date.now());
      const list = mergeBookedSlots(slots, visits, request.choice.doctor.id);
      setSlot(previous => list.find(item => !item.booked && item.id === previous?.id));
      setResult({ request, slots: list, error: '' });
    }).catch(e => {
      if (!alive) return;
      setSlot(undefined);
      setResult({ request, slots: [], error: messageOf(e) });
    }).finally(() => clearTimeout(hintTimer));
    return () => { alive = false; clearTimeout(hintTimer); };
  }, [request]);
  const refreshClock = () => setNow(new Date());

  useEffect(() => {
    if (step < 3 || confirmed) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      clearTimeout(timer);
      const current = new Date();
      setNow(current);
      timer = setTimeout(tick, 60000 - (current.getTime() % 60000));
    };
    tick();
    const listener = AppState.addEventListener('change', state => {
      if (state === 'active') {
        tick();
        if (step === 3) reload(n => n + 1);
      }
    });
    return () => {
      clearTimeout(timer);
      listener.remove();
    };
  }, [step, confirmed]);

  useEffect(() => {
    if (step < 3 || confirmed) return;
    const current = bookingDays(now);
    if (current[0].full !== days[0].full) {
      const index = current.findIndex(item => item.full === date);
      setDays(current);
      setDay(Math.max(0, index));
    }
    if (!locked.current && slot && Date.parse(slot.startsAt) <= now.getTime()) {
      setSlot(undefined);
      setReview(false);
      setScheduleNotice('Khung giờ đã qua. Vui lòng chọn giờ khác.');
      if (step === 4) back();
    }
  }, [now, step, days, date, slot, back, confirmed]);

  useEffect(() => {
    if (!confirmed && !review) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      if (locked.current) return true;
      if (review) setReview(false);
      else exit();
      return true;
    });
    return () => listener.remove();
  }, [confirmed, review, exit]);
  const covered = picker || !!pending || showTimes || review;
  const [symptoms, setSymptoms] = useState('');

  const [deadline, setDeadline] = useState(0);
  const expirePayment = useCallback(() => {
    if (locked.current || confirmed) return;
    Keyboard.dismiss();
    setReview(false);
    setShowTimes(false);
    setPicker(false);
    setPending(undefined);
    setFacility(facilities[0]);
    setMethod(undefined);
    setChoice(undefined);
    setSlot(undefined);
    setResult(undefined);
    setDay(1);
    setDays(bookingDays(new Date()));
    setSymptoms('');
    setProblem('');
    setScheduleNotice('');
    setDeadline(0);
    onTimeout();
  }, [confirmed, onTimeout]);

  useEffect(() => {
    if (step === 4 && !confirmed && !submitting && deadline && !secondsLeft(deadline)) expirePayment();
  }, [step, confirmed, submitting, deadline, expirePayment]);

  const description = symptoms.trim();
  const ready = !submitting && (member || (step === 2 ? !!facility && !!choice :
    !!slot && !loading && (step === 3 || description.length > 0)));
  const advance = async () => {
    if (!ready || locked.current) return;
    if (step === 4 && !secondsLeft(deadline)) {
      expirePayment();
      return;
    }
    if (slot && step >= 3 && Date.parse(slot.startsAt) <= Date.now()) {
      refreshClock();
      return;
    }
    if (step === 4) {
      Keyboard.dismiss();
      if (review && choice && slot) {
        locked.current = true;
        setSubmitting(true);
        setProblem('');
        try {
          const body = { serviceId: choice.service.id, slotId: slot.id };
          const identity = JSON.stringify(body);
          const retryKey = holdKeys.current.get(identity);
          // Retry an uncertain POST with its original idempotency key.
          if (!retryKey) {
            const visits = activeVisits(await api<Appointment[]>('/appointments'), Date.now());
            if (overlapsVisit(slot, visits, choice.doctor.id) || Date.parse(slot.startsAt) <= Date.now()) {
              throw new ApiError('Khung giờ không còn trống.', 409);
            }
            if (!secondsLeft(deadline)) return;
          }
          const key = retryKey || uuid.v4();
          holdKeys.current.set(identity, key);
          const saved = createdVisits.current.get(identity) ?? await api<Appointment>('/appointments', { body, key });
          if (!saved?.id || !saved.status || !Number.isFinite(Date.parse(saved.startsAt)) || !Number.isFinite(Date.parse(saved.endsAt))) throw new ApiError('Kiểm tra mục Lịch khám trước khi thử lại.', 502);
          createdVisits.current.set(identity, saved);
          const paid = await confirmDemoPayment(api, saved, paymentKeys.current);
          onSaved(paid);
          setConfirmed(paid);
          setReview(false);
        } catch (e) {
          if (e instanceof ApiError && e.status === 409) {
            const identity = JSON.stringify({ serviceId: choice.service.id, slotId: slot.id });
            holdKeys.current.delete(identity);
            createdVisits.current.delete(identity);
            setScheduleNotice('Không thể đặt lịch. Lịch vừa thay đổi, vui lòng chọn lại giờ.');
            setSlot(undefined);
            setReview(false);
            back();
          } else {
            setProblem(messageOf(e) + ' Kiểm tra Lịch khám nếu chưa rõ kết quả.');
          }
        } finally { locked.current = false; setSubmitting(false); }
      } else {
        setReview(true);
      }
      return;
    }
    if (step === 2) {
      const current = bookingDays(new Date());
      if (current[0].full !== days[0].full) {
        setDays(current);
        setDay(1);
        setSlot(undefined);
      }
    }
    if (step === 3) setDeadline(Date.now() + paymentWindow);
    next();
  };
  useEffect(() => {
    if (!picker) return;
    const listener = BackHandler.addEventListener('hardwareBackPress', () => {
      setPicker(false);
      return true;
    });
    return () => listener.remove();
  }, [picker]);

  const [failed, setFailed] = useState(false);
  if (confirmed) {
    const title = 'Đặt lịch thành công';
    const details = [
      ['👤  Họ tên', confirmed.patientName || patient],
      ['📅  Ngày khám', bookingDays(new Date(confirmed.startsAt))[0].full],
      ['🕐  Giờ khám', slotLabel(confirmed)],
      ['📍  Cơ sở', facility?.name],
      ['🏥  Chuyên khoa', choice?.service.departmentName],
      ['🩺  Bác sĩ', confirmed.doctorName],
      ['🏢  Phòng khám', choice?.service.roomId],
    ];
    return (
      <View style={b.page}>
        <View pointerEvents="none" style={b.decoration}>
          {[0, 60, 120].map(angle => (
            <View key={angle} style={[b.petal, { transform: [{ rotate: angle + 'deg' }] }]} />
          ))}
          <View style={b.wave} />
        </View>
        <View style={[s.row, b.header, { paddingTop: top + 14, paddingLeft: 12, gap: 10 }]}>
          <View style={[s.circle, s.logo]}>
            <Image accessibilityLabel="Bệnh viện ADEMAX" source={{ uri: logo }} style={{ width: 36, height: 36 }} />
          </View>
          <Text style={[s.brand, s.flex]}>{title}</Text>
        </View>
        <ScrollView style={s.flex} showsVerticalScrollIndicator={false}
          contentContainerStyle={[b.main, { paddingTop: 30, paddingBottom: 0 }]}>
          <View style={done.check}><Icon id={58826} size={50} color="white" /></View>
          <Text accessibilityRole="header" style={[b.center, done.title, { fontWeight: '700' }]}>{title}</Text>
          <View style={done.code}>
            <Text style={b.copy}>Mã phòng khám từ xa</Text>
            <ReceiptRoom api={api} appointment={confirmed} />
            <Text style={done.warning}>Lưu ý: Nếu bệnh nhân vào muộn quá 5 phút, lịch khám sẽ bị hủy.</Text>
          </View>
          <View style={done.details}>
            {details.map(([label, value]) => value ? (
              <View key={label} style={c.line}>
                <Text style={[b.copy, { width: '40%' }]}>{label}:</Text>
                <Text style={[c.value, { textAlign: 'right', fontSize: 15 }]}>{value}</Text>
              </View>
            ) : null)}
          </View>
        </ScrollView>
        <View style={[b.footer, { paddingBottom: bottom + 16 }]}>
          <TouchableOpacity accessibilityRole="button" style={[b.button, { backgroundColor: orange }]} onPress={exit}>
            <Text style={s.brand}>Về trang chủ</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  return (
    <View style={b.page}>
      <View style={s.flex} accessibilityElementsHidden={covered} importantForAccessibility={covered ? "no-hide-descendants" : "auto"}>
      <View pointerEvents="none" style={b.decoration}>
        {[0, 60, 120].map(angle => (
          <View key={angle} style={[b.petal, { transform: [{ rotate: angle + 'deg' }] }]} />
        ))}
        <View style={b.wave} />
      </View>
      <View style={{ backgroundColor: 'white' }}>
        <View style={[s.row, b.header, { paddingTop: top + 14 }]}>
          <TouchableOpacity accessibilityLabel="Quay lại" accessibilityRole="button"
            onPress={back} style={{ width: 42, transform: [{ rotate: '180deg' }], alignItems: 'flex-end' }}>
            <Icon id={58828} size={32} color="white" />
          </TouchableOpacity>
          <View style={[s.circle, s.logo]}>
            {failed ? <Icon id={57670} /> : <Image accessibilityLabel="Bệnh viện ADEMAX" source={{ uri: logo }}
              style={{ width: 36, height: 36 }} onError={() => setFailed(true)} />}
          </View>
          <Text adjustsFontSizeToFit numberOfLines={1} style={[s.brand, s.flex, { marginHorizontal: 8 }]}>
            🏥  {stages[step - 1]}
          </Text>

          <View style={{ marginLeft: 22 }}><Icon id={59645} color="white" /></View>
        </View>
      </View>
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets key={step} showsVerticalScrollIndicator={false}>
        <View style={b.progress}>
          <View style={{ flexDirection: 'row' }}>
            {stages.map((name, i) => (
              <View key={name} style={[s.flex, s.tile, { gap: 8 }]}>
                <View style={[b.dot, { backgroundColor: i === step - 1 ? orange : i < step ? '#F89468' : '#e2e2e2' }]}>
                  {i < step - 1 ? <Icon id={58826} color="white" size={18} /> :
                    <Text style={{ fontWeight: '700', color: i < step ? 'white' : '#777' }}>{i + 1}</Text>}
                </View>
                <Text style={[b.stage, i === step - 1 && b.active]}>
                  {i === 1 && step === 2 ? 'Phương\nthức' : name}
                </Text>
              </View>
            ))}
          </View>
          <View style={b.track}><View style={{ backgroundColor: orange, height: 4, width: member ? '25%' : step === 2 ? '50%' : step === 3 ? '75%' : '100%' }} /></View>
          <Text style={[b.copy, b.center]}>{['Ai là người khám?', 'Chọn cách đặt lịch', 'Chọn ngày & giờ', 'Kiểm tra thông tin'][step - 1]}</Text>
        </View>
        <View style={b.main}>
          {step === 4 && (
            <>
              <Text style={b.heading}>✅ Xác nhận thông tin đặt lịch</Text>
              <Text style={[b.copy, { marginTop: 10 }]}>Vui lòng kiểm tra thông tin và nhập triệu chứng</Text>
              <Text style={[s.title, b.active, b.section]}>📝 Triệu chứng/Lý do khám <Text style={c.required}>*</Text></Text>
              <View style={c.field}>
                <TextInput accessibilityLabel="Mô tả triệu chứng, bắt buộc" multiline maxLength={500}
                  value={symptoms} onChangeText={setSymptoms} style={c.input} textAlignVertical="top"
                  placeholder="Mô tả triệu chứng, tình trạng sức khỏe…" placeholderTextColor="#706966" />
                <Text style={c.count}>{symptoms.length}/500</Text>
              </View>
              <Text style={c.tip}>💡 Thông tin chi tiết sẽ giúp bác sĩ chuẩn bị tốt hơn cho buổi khám.</Text>
              <View style={c.summary}>
                <View style={[s.row, { gap: 8, marginBottom: 8 }]}>
                  <Icon id={61705} size={20} /><Text style={[s.title, b.active, s.flex]}>THÔNG TIN ĐẶT LỊCH</Text>
                </View>
                {[
                  ['Bệnh nhân', patient],
                  ['Cơ sở khám', facility?.name],
                  ['Phương thức', method?.name],
                  ['Chuyên khoa', choice?.service.departmentName],
                  ['Dịch vụ', choice?.service.name],
                  ['Bác sĩ', choice?.doctor.displayName],
                  ['Ngày khám', date],
                  ['Giờ khám', time],
                  ['Phòng khám', choice?.service.roomId || facility?.name],
                  ['Triệu chứng', description || 'Chưa có'],
                ].map(([label, value]) => value ? (
                  <View key={label} style={c.line}>
                    <Text style={c.key}>{label}:</Text>
                    <Text style={c.value}>{value}</Text>
                  </View>
                ) : null)}
                <View style={[s.row, c.fee]}>
                  <Text style={[b.copy, s.flex]}>Phí khám:</Text>
                  <Text style={[s.title, b.active]}>{money(choice?.service.priceVnd ?? 0)}</Text>
                </View>
                <Image source={{ uri: demoQr }} accessibilityLabel="Mã QR chuyển khoản demo" style={c.qr} />
                <PaymentCountdown deadline={deadline} expire={expirePayment} />
              </View>
              <View style={c.notice}>
                <Text style={[c.note, { fontWeight: '700', fontSize: 15 }]}>ⓘ  LƯU Ý QUAN TRỌNG</Text>
                <Text style={c.note}>• Vui lòng truy cập Phòng khám từ xa đúng giờ hẹn.</Text>
                <Text style={c.note}>• Có thể hủy lịch trước 2 tiếng</Text>
                <Text style={c.note}>• Liên hệ hotline nếu cần thay đổi: 1900 xxxxxx</Text>
              </View>
            </>
          )}
          {step === 3 && (
            <>
              <Text style={b.heading}>📅 Chọn ngày và giờ khám</Text>
              <Text style={[b.copy, { marginTop: 10 }]}>Bệnh nhân: {patient}</Text>
              <Text style={b.copy}>{choice?.service.name} · {choice?.doctor.displayName}</Text>
              <Text style={[s.title, b.active, b.section]}>Chọn ngày khám:</Text>
              <ScrollView horizontal contentContainerStyle={{ gap: 10 }} showsHorizontalScrollIndicator={false}>
                {days.map((date, index) => (
                  <TouchableOpacity key={date.full} accessibilityRole="radio" accessibilityState={{ checked: day === index }}
                    style={[b.day, { flex: 0, width: 82 }, index === day && b.chosen]} onPress={() => {
                      if (index === day && !loading) reload(n => n + 1);
                      if (index !== day) { setScheduleNotice(''); setSlot(undefined); }
                      setDay(index);
                    }}>
                    <Text numberOfLines={1} adjustsFontSizeToFit style={[b.stage, index === day && b.white]}>{date.label}</Text>
                    <Text style={[s.title, index === day && b.white]}>{date.short}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              <Text style={[s.title, b.active, b.section]}>Giờ khám:</Text>
              {time && (
                <View style={[s.row, b.card, b.timeCard]}>
                  <View style={[b.square, { backgroundColor: orange }]}><ClockIcon /></View>
                  <View style={s.flex}>
                    <Text style={[b.heading, { fontSize: 18 }]}>{time}</Text>
                    <Text style={[b.copy, { marginTop: 3 }]}>Ngày: {days[day].full}</Text>
                  </View>
                  <View style={b.check}><Icon id={58826} color="white" size={18} /></View>
                </View>
              )}
              {!!scheduleNotice && <Text accessibilityRole="alert" style={login.error}>{scheduleNotice}</Text>}
              {!!scheduleError && <Text style={login.error}>{scheduleError}</Text>}
              {loading && slowRequest === request && <Text style={b.copy}>Đang tải giờ trống…</Text>}
              {(noSlots || !!scheduleError) && <Text style={b.copy}>
                {scheduleError ? 'Nhấn lại ngày đã chọn để thử lại.' : 'Không còn giờ trống. Vui lòng chọn ngày khác hoặc nhấn lại ngày này để tải lại.'}
              </Text>}
              <TouchableOpacity accessibilityRole="button" disabled={!canPickTime}
                accessibilityState={{ disabled: !canPickTime }}
                onPress={() => {
                  const current = new Date();
                  setNow(current);
                  if (availableSessions(schedule, date, current).some(group => group.times.some(item => !item.booked))) setShowTimes(true);
                }}
                style={[b.button, { marginTop: 10, minHeight: 55, borderWidth: 0,
                  backgroundColor: !canPickTime ? '#e1e1e1' : time ? '#f7f7f7' : orange }]}>
                {time ? <Icon id={63628} color="#777" size={19} /> : <ClockIcon size={17} color={canPickTime ? 'white' : gray} />}
                <Text style={[s.brand, (!canPickTime || !!time) && { color: gray }]}>{time ? 'Đổi giờ khám' : 'Chọn giờ khám'}</Text>
              </TouchableOpacity>
            </>
          )}
          {step <= 2 && <>
          <Text style={b.heading}>{member ? '👥 Chọn người cần khám' : '🩺 Chọn phương thức đặt lịch'}</Text>
          <Text style={[b.copy, { marginTop: 10 }]}>
            {member ? 'Vui lòng chọn thành viên gia đình cần đặt lịch khám' : 'Đặt lịch khám cho: ' + patient}
          </Text>
          {member ? (
            <>
              <View accessibilityRole="radio" accessibilityState={{ checked: true }}
                accessible style={[s.row, b.card, b.profile]}>
                <View style={b.check}><Icon id={58826} size={16} color="white" /></View>
                <View style={[b.square, { borderRadius: 24 }]}><Text style={[s.title, b.active]}>{patient.slice(0, 2).toUpperCase()}</Text></View>
                <View style={s.flex}>
                  <Text style={s.title}>{patient}</Text>
                  <Text style={b.owner}>Chủ tài khoản</Text>
                </View>
              </View>
              <Text style={[b.copy, b.center, b.section]}>Lịch khám được đặt cho tài khoản đang đăng nhập.</Text>
            </>
          ) : (
            <>
              <View style={[s.row, { gap: 8, marginTop: 19, marginBottom: 14 }]}>
                <Icon id={57544} size={20} /><Text style={[s.title, b.active]}>Chọn cơ sở khám</Text>
              </View>
              <TouchableOpacity accessibilityRole="button" onPress={() => setPicker(true)}
                accessibilityLabel={facility ? 'Đổi cơ sở khám, đang chọn ' + facility.name : 'Chọn cơ sở khám'}
                style={[s.row, b.card, { backgroundColor: '#fafafa' }, facility && b.selectedFacility]}>
                <View style={[b.square, { backgroundColor: facility ? '#FFE2CF' : '#eee' }]}>
                  <Icon id={57544} color={facility ? orange : '#999'} />
                </View>
                <View style={s.flex}>
                  {facility ? (
                    <>
                      <Text style={[s.title, { fontSize: 16 }]}>{facility.name}</Text>
                      {!!facility.address && <Text style={[s.hint, { marginTop: 5 }]}>{facility.address}</Text>}
                    </>
                  ) : <Text style={{ color: '#777', fontSize: 16 }}>Chưa chọn cơ sở khám</Text>}
                </View>
                {facility ? <Text style={b.changeFacility}>Đổi</Text> : <Icon id={58828} color="#bbb" />}
              </TouchableOpacity>
              <View style={{ height: 1, backgroundColor: '#ccc6cf', marginVertical: 24 }} />
            </>
          )}
          </>}
          {step === 2 && (
            <>
              {methods.slice(0, facility ? 3 : 2).map(item => {
                const checked = !!facility && method === item;
                return (
                  <TouchableOpacity key={item.name} accessibilityRole="radio" disabled={!facility}
                    accessibilityState={{ disabled: !facility, checked }} onPress={() => setPending(item)}
                    style={[s.row, b.card, { opacity: facility ? 1 : 0.48, marginBottom: 16 },
                      checked && { borderColor: orange, borderWidth: 2 }]}>
                    {checked ? <View style={b.check}><Icon id={58826} size={16} color="white" /></View> :
                      <View style={b.radio} />}
                    <View style={b.square}>
                      {item.icon ? <Icon id={item.icon} /> : <View style={b.door}><View style={b.knob} /></View>}
                    </View>
                    <View style={s.flex}>
                      <Text style={s.title}>{item.name}</Text>
                      <Text style={[b.copy, { marginTop: 5 }]}>{item.detail}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
              {facility && method ? (
                <>
                  <Text style={[s.title, b.active, { marginBottom: 14 }]}>Bạn đã chọn {method.subject}:</Text>
                  <View style={[s.row, b.card, { backgroundColor: '#fafafa' }]}>
                    <View style={[b.square, { backgroundColor: '#eee', borderRadius: 24 }]}>
                      <Icon id={method.icon === 61702 ? 59391 : method.icon || 57544} color="#999" />
                    </View>
                    <View style={s.flex}>
                      <Text style={{ color: '#777', fontSize: 16 }}>{choice?.name ?? 'Chưa chọn ' + method.subject}</Text>
                      <Text style={[b.copy, { marginTop: 5 }]}>{choice ? choice.degree + ' · ' + choice.detail : 'Nhấn "' + method.name + '" ở trên để chọn'}</Text>
                    </View>
                  </View>
                </>
              ) : <View style={{ height: 1, backgroundColor: '#eee', marginHorizontal: 8 }} />}
            </>
          )}
        </View>
      </ScrollView>
      <View style={[s.row, b.footer, { paddingBottom: bottom + 16 }]}>
        <TouchableOpacity accessibilityRole="button" onPress={member ? exit : back}
          style={[b.button, s.flex, member && { borderColor: '#ff472f' }]}>
          <Text style={[b.action, member && { color: '#ff472f' }]}>{member ? 'Thoát' : 'Quay lại'}</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" disabled={!ready} accessibilityState={{ disabled: !ready }} onPress={advance}
          style={[b.button, { flex: 2, borderWidth: 0, backgroundColor: ready ? orange : '#e1e1e1' }]}>
          <Text style={[s.brand, !ready && { color: '#999' }]}>{step === 4 ? 'Xác nhận đặt lịch' : 'Tiếp tục'}</Text>
        </TouchableOpacity>
      </View>
      </View>
      {review && step === 4 && (
        <View style={[s.overlay, { backgroundColor: 'rgba(0,0,0,0.54)' }]}
          accessibilityViewIsModal onAccessibilityEscape={() => !locked.current && setReview(false)}>
          <TouchableOpacity style={StyleSheet.absoluteFill} activeOpacity={1} accessibilityLabel="Đóng bảng xác nhận"
            onPress={() => !locked.current && setReview(false)} />
          <View style={[s.sheet, { maxHeight: '92%', paddingHorizontal: 0 }]}>
            <View style={[s.handle, { alignSelf: 'center', marginVertical: 12 }]} />
            <View style={[s.row, c.reviewHeader]}>
              <Icon id={60007} />
              <Text style={[s.title, s.flex, { fontSize: 18 }]}>Xác nhận đặt lịch</Text>
              <TouchableOpacity accessibilityRole="button" accessibilityLabel="Đóng" style={b.tool}
                onPress={() => !locked.current && setReview(false)}>
                <Text style={{ fontSize: 28, color: '#222' }}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={{ flexShrink: 1 }} contentContainerStyle={c.reviewBody}>
              {[
                ['👤', 'Họ tên', patient],
                ['🏥', 'Chuyên khoa', choice?.service.departmentName],
                ['🩺', 'Bác sĩ', choice?.doctor.displayName],
                ['🏥', 'Dịch vụ', choice?.service.name],
                ['📅', 'Ngày khám', date],
                ['🕐', 'Giờ khám', time],
                ['🏢', 'Phòng khám', choice?.service.roomId || facility?.name],
                ['📝', 'Triệu chứng', description],
              ].map(([icon, label, value]) => value ? (
                <View key={label} style={c.line}>
                  <Text style={c.reviewLabel}>{icon}  {label}:</Text>
                  <Text style={c.value}>{value}</Text>
                </View>
              ) : null)}
              <View style={[s.row, c.reviewNote]}>
                <Text style={[b.active, { fontSize: 20, color: '#0277BD' }]}>ⓘ</Text>
                <Text style={[s.flex, b.copy, { fontStyle: 'italic', color: '#03699F' }]}>
                  {problem || (submitting ? 'Đang đặt lịch và thanh toán mô phỏng…' : 'Xác nhận đặt lịch sẽ tự động thanh toán mô phỏng. Không chuyển tiền thật.')}
                </Text>
              </View>
            </ScrollView>
            <View style={[s.row, c.reviewActions, { paddingBottom: bottom + 16 }]}>
              <TouchableOpacity accessibilityRole="button" style={[c.reviewButton, { borderColor: '#bbb' }]}
                onPress={() => !locked.current && setReview(false)}>
                <Text style={{ color: '#665398', fontSize: 16, fontWeight: '600' }}>Hủy</Text>
              </TouchableOpacity>
              <TouchableOpacity accessibilityRole="button" disabled={!ready} onPress={advance}
                style={[c.reviewButton, { backgroundColor: '#0284C7', borderColor: '#0284C7', elevation: 2 }]}>
                <Text adjustsFontSizeToFit numberOfLines={1} style={[s.brand, { fontSize: 15 }]}>Xác nhận đặt lịch</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
      {showTimes && facility && choice && (
        <TimeSheet available={available} facility={facility.name} choice={choice} date={days[day].full} time={time}
          loading={loading} problem={scheduleError} refresh={() => reload(n => n + 1)}
          close={() => setShowTimes(false)} select={value => {
            const current = new Date();
            setNow(current);
            if (value.booked || Date.parse(value.startsAt) <= current.getTime()) return;
            setScheduleNotice('');
            setSlot(value);
            setShowTimes(false);
          }} />
      )}
      {pending && (
        <MethodSheet api={api} item={pending} selected={pending === method ? choice : undefined}
          close={() => setPending(undefined)} choose={row => {
            setSlot(undefined);
            setScheduleNotice('');
            setChoice(row);
            setMethod(pending);
            setPending(undefined);
          }} />
      )}
      {picker && (
        <View style={[s.overlay, { backgroundColor: 'rgba(0,0,0,0.54)' }]}
          accessibilityViewIsModal onAccessibilityEscape={() => setPicker(false)}>
          <TouchableOpacity style={StyleSheet.absoluteFill} accessibilityLabel="Đóng danh sách"
            activeOpacity={1} onPress={() => setPicker(false)} />
          <View style={[s.sheet, { height: '80%', paddingHorizontal: 0 }]}>
            <View style={[s.handle, { alignSelf: 'center', marginVertical: 8 }]} />
            <View style={[s.row, b.facilityHeader]}>
              <Icon id={57544} />
              <Text style={[s.title, s.flex, { fontSize: 20 }]}>Chọn cơ sở khám</Text>
              <TouchableOpacity onPress={() => setPicker(false)} accessibilityLabel="Đóng"
                accessibilityRole="button" style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 28, color: '#222' }}>×</Text>
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: bottom + 16 }}>
              {facilities.map(place => {
                const active = place === facility;
                return (
                  <TouchableOpacity key={place.name} accessibilityRole="radio" accessibilityState={{ checked: active }}
                    style={[s.row, b.facilityRow, active && { backgroundColor: '#FFF6EF', borderRadius: 8 }]}
                    onPress={() => {
                      if (facility !== place) {
                        setSlot(undefined);
                        setChoice(undefined);
                        setMethod(methods[1]);
                      }
                      setFacility(place);
                      setPicker(false);
                    }}>
                    <View style={[b.square, !active && { backgroundColor: '#f6f6f6' }]}>
                      <Icon id={57544} color={active ? orange : '#777'} />
                    </View>
                    <View style={s.flex}>
                      <Text style={[s.title, !active && { fontWeight: '400' }]}>{place.name}</Text>
                      {!!place.address && <Text style={[b.copy, { marginTop: 5 }]}>{place.address}</Text>}
                    </View>
                    {active ? <View style={b.check}><Icon id={58826} size={18} color="white" /></View>
                      : <Icon id={58828} color="#aaa" />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      )}
    </View>
  );
}

const done = StyleSheet.create({
  check: { alignSelf: 'center', width: 60, height: 60, borderRadius: 30, backgroundColor: '#0284C7',
    alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 23, marginTop: 16, marginBottom: 22, color: '#0284C7' },
  code: { padding: 16, backgroundColor: '#FFF1E8', borderColor: '#F3AD88', borderWidth: 1, borderRadius: 12 },
  domain: { flexShrink: 1, fontSize: 20, fontWeight: '400', fontStyle: 'italic',
    textDecorationLine: 'underline', color: '#03699F' },
  copyButton: { width: 44, height: 44 },
  copyBack: { position: 'absolute', top: 10, left: 11, width: 16, height: 19,
    borderWidth: 2, borderColor: '#0284C7', borderRadius: 3 },
  copyFront: { position: 'absolute', top: 15, left: 16, width: 16, height: 19,
    borderWidth: 2, borderColor: '#0284C7', backgroundColor: '#FFF1E8', borderRadius: 3 },
  feedback: { fontSize: 13, color: '#03699F' },
  warning: { marginTop: 8, fontSize: 12.5, lineHeight: 18, color: '#686563', fontStyle: 'italic' },
  details: { backgroundColor: 'white', padding: 16, borderRadius: 12, marginVertical: 12, gap: 13 },
});

const c = StyleSheet.create({
  timer: { color: '#B83B10', fontSize: 24, fontWeight: '700', fontVariant: ['tabular-nums'] },
  reviewHeader: { paddingLeft: 20, paddingRight: 12, gap: 12, minHeight: 70 },
  reviewBody: { padding: 20, gap: 13 },
  reviewLabel: { width: '34%', color: '#242124', fontSize: 14, fontWeight: '500', lineHeight: 20 },
  reviewNote: { marginTop: 8, backgroundColor: '#EAF7FF', borderWidth: 1, borderColor: '#83CFFA',
    padding: 15, borderRadius: 12, gap: 12 },
  reviewActions: { padding: 20, gap: 16, borderTopWidth: 1, borderColor: '#eee', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)' },
  reviewButton: { flex: 1, minHeight: 54, paddingHorizontal: 6, justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderRadius: 5 },
  required: { color: '#bf2a14' },
  field: { backgroundColor: 'white', borderRadius: 12 },
  input: { padding: 16, height: 144, fontSize: 16, lineHeight: 23, color: '#242124',
    borderRadius: 12, borderWidth: 1, borderColor: orange },
  count: { textAlign: 'right', color: '#565156', paddingVertical: 4, paddingHorizontal: 16 },
  tip: { fontStyle: 'italic', fontSize: 13, color: '#665e58', marginTop: 10, lineHeight: 18 },
  summary: { marginTop: 24, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#f2b99c',
    backgroundColor: 'rgba(255,248,240,0.85)', gap: 9 },
  line: { flexDirection: 'row', gap: 8 },
  key: { width: '32%', fontSize: 14, lineHeight: 20, color: gray },
  value: { flex: 1, color: '#222', fontWeight: '600', fontSize: 14, lineHeight: 20 },
  fee: { borderTopColor: '#dec8bb', borderTopWidth: 1, marginTop: 10, paddingVertical: 12 },
  qr: { alignSelf: 'center', width: 174, height: 174, borderRadius: 8 },
  notice: { backgroundColor: '#fff9e2', borderWidth: 1, borderColor: '#ffce69', borderRadius: 12,
    marginTop: 24, padding: 16, gap: 8 },
  note: { color: '#76520b', lineHeight: 20, fontSize: 14 },
});

const b = StyleSheet.create({
  selectedFacility: { backgroundColor: '#FFF4EB', borderColor: '#F6AC83', borderWidth: 1.5, gap: 12, padding: 14 },
  changeFacility: { color: '#B83B10', fontSize: 13, fontWeight: '600', paddingVertical: 5, paddingHorizontal: 10,
    borderWidth: 1, borderRadius: 16, borderColor: '#F5B28E', backgroundColor: '#FFE7D7', overflow: 'hidden' },
  section: { marginTop: 20, marginBottom: 16 },
  day: { flex: 1, minHeight: 70, gap: 7, borderRadius: 12, borderWidth: 1, borderColor: '#ddd',
    backgroundColor: 'white', justifyContent: 'center', alignItems: 'center', elevation: 1 },
  chosen: { backgroundColor: orange, borderColor: orange },
  white: { color: 'white' },
  timeCard: { backgroundColor: 'rgba(237,89,39,0.09)', borderColor: orange, borderWidth: 2, marginBottom: 16 },
  location: { padding: 13, gap: 8, backgroundColor: '#FFF2E9', borderRadius: 8, borderColor: '#F9BF9F', borderWidth: 1 },
  bookedSlot: { backgroundColor: '#eee', opacity: 0.55, elevation: 0 },
  bookedLabel: { fontSize: 11, color: '#444', fontWeight: '500' },
  slot: { width: '48.6%', minHeight: 54, alignItems: 'center', paddingVertical: 6, borderRadius: 14, backgroundColor: 'white', borderColor: '#ddd',
    borderWidth: 1, justifyContent: 'center', gap: 5, elevation: 1 },
  tool: { width: 40, height: 44, alignItems: 'center', justifyContent: 'center' },
  search: { margin: 16, paddingHorizontal: 12, gap: 14, borderRadius: 12, borderColor: orange, borderWidth: 1 },
  result: { minHeight: 100, paddingHorizontal: 12, paddingVertical: 14, gap: 14,
    borderBottomWidth: 1, borderColor: '#ccc9cf' },
  door: { width: 15, height: 18, borderWidth: 2, borderColor: orange, borderLeftWidth: 10, justifyContent: "center" },
  knob: { width: 2, height: 2, backgroundColor: "white", left: -4 },
  facilityHeader: { paddingHorizontal: 16, minHeight: 74, gap: 12, borderBottomWidth: 1, borderColor: "#ccc" },
  facilityRow: { minHeight: 102, padding: 16, gap: 16, borderBottomWidth: 1, borderColor: "#ddd" },
  page: { flex: 1, backgroundColor: '#FFF1E6', backgroundImage: 'linear-gradient(170deg, #ffffff 22%, #FFF8F2 44%, #FFDDC3 75%, #FFB482 93%, #FF904D 100%)' },
  decoration: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  petal: { position: 'absolute', bottom: 94, left: -6, width: 108, height: 280, borderRadius: 60, backgroundColor: 'rgba(255,255,235,0.24)' },
  wave: { position: 'absolute', width: '160%', height: 150, bottom: 30, left: '-35%', borderBottomWidth: 12,
    borderRadius: 110, borderColor: 'rgba(255,255,255,0.68)', transform: [{ rotate: '-12deg' }] },
  header: { backgroundColor: orange, paddingLeft: 8, paddingRight: 16, paddingBottom: 16,
    borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  progress: { backgroundColor: 'white', padding: 16 },
  dot: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  stage: { fontSize: 12.5, lineHeight: 17, color: gray, textAlign: 'center' },
  active: { color: '#BD4013', fontWeight: '700' },
  track: { backgroundColor: '#e1e1e1', marginHorizontal: 8, marginTop: 13, marginBottom: 8 },
  main: { width: '100%', maxWidth: 600, alignSelf: 'center', padding: 16, paddingTop: 19 },
  heading: { color: '#BF4012', fontSize: 20, fontWeight: '700' },
  copy: { fontSize: 14.5, lineHeight: 21, color: '#747474' },
  center: { textAlign: 'center' },
  card: { padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#ddd', backgroundColor: 'white', gap: 16 },
  profile: { marginTop: 24, minHeight: 130, borderColor: orange, borderWidth: 2 },
  check: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: orange },
  square: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#FFF0E7', alignItems: 'center', justifyContent: 'center' },
  owner: { alignSelf: 'flex-start', color: '#B83B10', backgroundColor: '#FFF0E7', fontSize: 13, borderRadius: 12,
    overflow: 'hidden', paddingHorizontal: 8, paddingVertical: 3, marginVertical: 5 },
  radio: { width: 24, height: 24, borderWidth: 2, borderRadius: 12, borderColor: '#bbb' },
  footer: { width: '100%', maxWidth: 600, alignSelf: 'center', gap: 16, paddingHorizontal: 16, paddingTop: 8 },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', minHeight: 48, borderWidth: 1,
    borderColor: orange, borderRadius: 12, gap: 8 },
  action: { color: '#B83B10', fontWeight: '600', fontSize: 14.5 },
});

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFF3EA' },
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  content: { paddingHorizontal: 16, paddingBottom: 24, alignSelf: 'center', width: '100%', maxWidth: 600 },
  headerBg: { position: 'absolute', top: 0, left: 0, right: 0, height: 128,
    backgroundColor: orange, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  header: { marginLeft: -4, paddingTop: 16, paddingBottom: 20 },
  circle: { width: 42, height: 42, borderRadius: 21, alignItems: 'center',
    justifyContent: 'center', backgroundColor: '#FFF0E7' },
  logo: { width: 40, height: 40, backgroundColor: 'white' },
  brand: { color: 'white', fontSize: 16.5, fontWeight: '700' },
  hello: { color: 'white', fontSize: 12, marginTop: 2, fontWeight: '500' },
  card: { borderRadius: 18, backgroundColor: 'white', marginBottom: 16,
    boxShadow: '0 4px 12px rgba(147,59,16,0.04)' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 19, paddingTop: 16, paddingBottom: 9 },
  tile: { width: '33.333%', alignItems: 'center', gap: 5 },
  label: { fontSize: 13.5, lineHeight: 15, color: '#222', fontWeight: '600', textAlign: 'center' },
  more: { minHeight: 48, justifyContent: 'center', gap: 6, borderTopWidth: 1, borderColor: '#eee' },
  moreText: { color: orange, fontSize: 14.5, fontWeight: '600' },
  title: { fontSize: 17, fontWeight: '700', color: '#222' },
  body: { color: gray, fontSize: 14.5, lineHeight: 20, marginTop: 7, marginBottom: 14 },
  add: { flex: 1, justifyContent: 'center', minHeight: 48, borderRadius: 25, gap: 8,
    backgroundColor: orange, elevation: 2 },
  help: { width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: orange,
    alignItems: 'center', justifyContent: 'center' },
  bannerRow: { alignItems: 'center', overflow: 'hidden' },
  banner: { width: '85%', aspectRatio: 1.35, borderRadius: 18, overflow: 'hidden',
    backgroundColor: '#E75624', justifyContent: 'flex-end' },
  caption: { padding: 12, backgroundColor: '#B83B10' },
  hotline: { fontSize: 14, color: 'white', marginTop: 6 },
  tabs: { backgroundColor: 'white', paddingTop: 7, borderTopWidth: 1, borderColor: '#eee' },
  tabIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  overlay: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0,0,0,0.30)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20,
    paddingHorizontal: 20, width: '100%', maxWidth: 600, maxHeight: '92%', alignSelf: 'center' },
  handleArea: { height: 37, alignItems: 'center', justifyContent: 'center' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#ddd' },
  question: { fontSize: 17, lineHeight: 22, color: '#222' },
  hint: { fontSize: 13, lineHeight: 17, color: '#757575' },
  option: { borderWidth: 1, borderColor: '#dedede', borderRadius: 12, minHeight: 89,
    padding: 14, gap: 12, marginTop: 12 },
  badge: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#FFF0E7', borderRadius: 9 },
});

// Material Icons (Google, Apache 2.0) – PNG từ @expo/vector-icons để dùng ngoại tuyến.
const icons: Record<number, string> = {
    "61705":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAG8SURBVHhe7ZxRSkNBEAT3AJ7NE3hGL+HBlP0IQuGQdL80boYpqL/Zekwg4kKStYZhGIZheIz3tdbnWuvbdJ/djXa8rbW+/ljYdbd2sw3PfHFu7mYL9luCyz3LFm+3K39z7rnbLw+XerYvDxdyF+N5t3McXMhdjOfdznFwIXcxnnc7x8GF3MV43u0cBxdyF+N5t3McXMhdjOfdToSP0H/D/+XeZe90mWffoU7z8p2u84tz077TJe9Qp2nd6ZJ3qNO07nSMdFeGge7KMNBdGQa6K8NAd2UY6K4MA92VYSBpBeeSyjCQtIJzSWUYSFrBuaQyDCSt4FxSGQaSVnAuqQwDSSs4l1SGgaQVnEsqw0DSCs4llWEgaQXnksow4JqGz3OVYcA1DZ/nKsOAaxo+z1WGAdc0fJ6rDAOuafg8VxkGXNPwea4yDCSt4FxSGQaSVnAuqQwDSSs4l1SGgaQVnEsqw0DSCs4llWEgaQXnksowkLSCc0llGEhawbmkMgwkreBcUhkGuivDQHdlGOiuDAPdlWGguzIMdFeGge7KzMeA7zAfJH+A+SrCHebLLA9y9SclTrPtT1wMwzAMwy8/MCPfRX6THuIAAAAASUVORK5CYII=",
    "61702":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAJkSURBVHhe7ZqBTcQwDEUzAAuwAAuwABMwARuwASuwAjOwBFuwDOhLjRR9xXHa2HB1/aQvna6pe3ZtJ+m1lCRJkiRJkiRJkiQqD6WUt1LKZynlh4TvcAxjLse9EBRJGHuZQD13AjCrFzYWDZQMO71X72w0CiuZwwqXSeg57OSqQvWkPQ15VrAZAo/sqQqRRa8dx6yEpn96PMqrKkSZsVPWOj3skLVODztkrdPDDlnr9GSTVshpXiEXihNgB87OrSpEeVU8sgg2Q2H5uAO2QmIRpBCNecRKkMJmDoP+sadxoyGH6zkzwGmsk3qLSXyHY5cMjDUZaIEs1QHZ7AesBKcq7HLBIjhV4TLpEluWx+3O1VmHZ55vPqFBa8g4DvsVfNbO+fdNLx5JSFNwT9J/71r2jB594BiPnz3XhfreD7KBf4wmqS+MHrzNODgK0p81bDg3mymS2hJpkexKGddDervEvczg1JFs6emOjW/wuCopoD1GWeQCnPnoXGxFEjxOGy/B5x+1o4K7YZU1rSR4nDZegs8/amfIKFVXJcHjqm6yxL46F7CSNCNZNGlpJjRt0pZL/Z6e+IIbknOQFNSWUfaYvtIn3UkrIRA9PBeKptsNNm4tlK+EdnP4xXN8HmUetKdEp+ALeEi6o1oWHRFuiLT2OgRfwENSmQGPHmgaJDbupdEPlrYMKzILEhv2kraBvNlMYqOekqb8CnqS1rhboSFra7jlILFBb42m70p9vNILFr7DOqc2fjjvHqSzMxMk8+n/bMwESeuD4dGCNFPe4ZGClMFpQJDafz8yOAK8l0uSJEmSgPwCDGvOv/knPP0AAAAASUVORK5CYII=",
    "57544":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAJDSURBVHhe7ZuNTcQwDIU9AAuwAAuwABMwARuwASuwAjOwBFuwDOhJV6my0tR10vg15096Errr9Vwr/onDiSRJkiRJcpxnEXkXke+b/pSW13ENrr0L8KCfBWdYhc9O6Sw8VGmVeIV7TeGoBxH5KDxgL+He+I5L8iQiP4WH6i18B77rUsBg/SBn6zJOinDOInonRTpnEa2TkCxH5Jw9wQbKxH1mtToq2EIFehJtZLSo+qSeTWAvwSYKGFfPIopV1LK3WuvrtjGF8Ld+3yPYFo426qhe9Q1X4D19/VGF0hJeKMeP+oYFcE1L+xAaZggHbZBVFucs4Fr9eatgYxje6lULqy284RZazbwO8qLvY1Gog7QxFqFCefFWtzC0IRa15ARvzgtDG2JROmhHdxVimaR38G4zRpb50O3GW8Egq0Y1irAxjJYR66itRvgIVht0VLVw84bVWuF485DWtOOOl4JhLIJtFGjDWEQD04nGIqqTjZYyfJYsFXIo3q76DIV2z1swJevQMWuN34KxowUbaOnR2LWq1nhSELmKsCWhJ3IV0eYeTcQqoqxcW7QcKHpF1/fs0WvDaVHLnDuMUd01wpnyP8ostEwcrbpMYt6iZRq4J6oNqZeWsWxNlw4tjffAr6bLh5am525/itDS9KpqU4WWpsdIZLrQ0rScgkwZWhrvTxYusVPvhScfhZ+QjuZIPqIfgp2F5biI4nQ0klp/RPvTppHAAVsDtrvLO1uU9ms05+osrKeQd5uU94Bj0jlJkiRJ0oV/q2TunDWZmHkAAAAASUVORK5CYII=",
    "58837":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAJ9SURBVHhe7Zvrbd0wDEY5QBfoAlkgC2SCTtANskFWyAqdIUt0iy6T4ADXgEGYlGyLlN3wAN+f+9Djk0TRuroiRVEURVEURVEUxXfhSUR+i8gfEfkQkc8N/Xu89yoiz7qAg7zrF67ETxF5e3Rcm9ErOviiC+6E71LG5cCYpXGjhMnMwB+6MoN1/ZeBxrM8dOdGC6M89OBcAmLM343ORIm6qFOjzUHTIUboRmXp16odW+agqdBA3SBLjDpBG0O3Rp/XeG9vYMcYyxw0jV5zaDyBey8Y5nW8V1PoWVbkPEeM0VCGlTv1KB1GVjdCax0bRsHupevpUTqt3WorvoyiZ+ZqpdLKcyLNWWDp6no9pUEs0JWvlWHOkaCdhte4iJij8er3lAKPEbriRUz5aI6ag1LwdpARW7nHGXNQCtbOReMjOWsOCsdbXpGzZ4Q5KBwr92BWRTHKHBSOlfvwUBnBSHNQOFZidvQo1GO0OSgc60ExIzG8BdYOVjzQxpRBCm1MGaSoJdaggnSDzG3+lmQnirdjxqPGrZj1sNqLd9LZ+1v+aaydLPq4owfr8SR1hs88MPPwZk/rksNQvGWWceRqYaUgKG15LVhTGWUc2mus3RVNWfredEaZiWPrXsC0Ze+NWpZJLXOm52fWjpZhUmuAuDaTHns0My4v0GkvIC+KHJxdWNn1WqOuv3gpxlqjB+U0rViwiB1lr1HMGMrvvWk2Pe5Y9JqEWlfwuDxOedbpgSXi0qXpWW5RutyysmBGtHa3kWLpbc3CS5N1kZxlOn0rP0PEXxHQkWB/aejM3jvPWnyXMv4rY7YgXrT+DoV4j8/w2dvFmKIoiqIoiqIoiuIYXyMxZZAU56x3AAAAAElFTkSuQmCC",
    "58826":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAADvSURBVHhe7dDhCQIxDIbhDOAcjuNi7uISDqYULtxRvM/e2SJN3gfyp6WQvmYAAAAAAABATJf6AKsS52lm9/oCa5zXMkTaqOMQaWMvDpEa4pS51Y+yII5AHIE4AnEE4gjEEYgjEEcgjkAcgTgCcQTiCNPGuZrZY/nAKFPH8QXLB0ZEChFnVKRQcXpHmjZOURarl+0Zaeo4blSkEHFc70ih4rhekULGcb9GCh3HnY2UIo47GilVHNcaKWUc1xIpbRz3LZKa8HHcmUhp4rgjkdLFcS2R0sZxKlL6OO5TJOJUtpGIs6OEIQ4AAAAAAMB/vQFVFojpPDc4twAAAABJRU5ErkJggg=="
,
    "63628":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAIiSURBVHhe7ZzhTewwEAZdAHVQDhXQwSuFXmiCLmgGtD8sRaM4dhx/9u7DI41Ah8luRnDoECKlzWaz2Wz+Ku8ppc+U0s8E3zjcMy8ppa+Tm1AbJtKKOFn3kWxBLj1b15FmPefUdBuJiyp9PXnsqMtIXFKpES4SF1SaCRWJyyk9EiYSF1NKQkTiUkrPcB+JCykt4ToSl1F6hdtIXERpDZeRuITSFtxF4gJKW7FIVy+gp0bicKV3qP0KZlokDlZ6FxeROFRpD7VIcjhQaS9XkeRwoNInlCLJ4cBoyuHAaMrhwGjK4cBoyuHAaMrhwGjK4cBIfvBmFHBoFKfEMTg4gtPiGBzu3alxDC7g2elxDC7h1SVxDC7i0VoceyF7/COMfzzwBC7jzZY4Z6/ya5/XDC/sydpNluK0fn4TvKgXW26uFsh8/O3GC3qwJU6mJdIjeLHV1uJYEDtjb4+PXUV6BC+20pY4OYS9bYlkP90ewQuu8k6cbC0SP94FF11hT5wsI+SzfLwbDpztkzhZxrD3h8QxOGymI+JkGWkYHDTLkXFar9kFh8ywdiM9cf6br6BQcQwOUxoujsGBKkPGMThUYdg4BgePNnQcg8NHe4X7OAYXGG2JEHEMLjHaEiHiGFxktCV47splcYzvk4VGWoLnSi6NY9jvbLnUSEvw3JnL4xg9T5Z3LMFz1EWcjDJSCZ476irOEcW/pijBc1m3cTabzWazWcsv1q8MJ2wlTfEAAAAASUVORK5CYII=",
    "59391":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAI6SURBVHhe7ZqBTcUgFEUZwAVcwAVcwAmcwA3cwBVcwRlcwi1cRnOSkvzc8LB8S1v49yQ3+WmBx3uFRws/JWOMMcYYY4wxt8Z9SuktpfSZUvoRcY17lLk5cLoUlEiUvZlAPRcCsFbUnZr/BGf6ID0VnL1WtDUVdwUnVd9LrkH81vsq2pyG94KDWQTkQSss12qJnDangNVHnWtxshbcKVa2l4JjiNGxlmgk0fbwfBQca3360Sik7eEpJdwvLbQC6mg7tD086hRqmV6ZaJoNjzrkAAmeYn8QPfktkvQ1I/F0RMt8ywoUrYRTLPPR00d+UVyoOck0edQKy7VoeqI1wR2G2ijSYNWCcqlpRk9mi72grGn3hLYI0rTByfwnSNMHJ0P+qCVuFWWnyzlrwOnXIDFzjXs3GRhjTBc4ieANmdxC4iXPlL72s/JJB2WpQ92pTjNwhqUZB2uBaBVt0SZtDxkwDvaiL/AewtYQh4k80S1HSquwfcqXSXLDkYFR0ZfSDsHuMP+3mEr5K16l5VpF3w7LURwNt44a9pX5UxTToHTcHEFZ6lC3tDddE31ssbUJGNSORMIhtka3/GSgLdpsCdZuQWLIrunYXn+fwwa21L6KPu8y3XhhU+OX4v4uHRGwuaZv3YlGD0n1iMAo9CFK8NecxzWjRhGJ8AzBydCXaAHpjhpEPLGzEY2i7qhBB0hQgw6QoAYvg3Qmaf8OD9Ao6o4aHE3dUYOjqTtqcDR1Rw2OJmOMMcYYY4wxJ+cXAISJzjgpEOAAAAAASUVORK5CYII=",
    "59979":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAGBSURBVHhe7ZnBbQQxCEVdQBpIA6kjFaSCdLAdpIXtJU2kizSTiMNcEIhdPGYw/Ce942DD4VtixgAAAAAAAAAAUJXXMcbfyVLNMnwKDc5KNcvwMsb4FZr0SrWoZinehEa9Uq2SfAjNPivVKM1daPpR6dvyUHb8CM1b0jflckfD8+yXetYfgQ/Ash18AJbt4AOwbAcfgGU7+AAs28EHYNkOPgDLdvABWLaDD8CyHXwAlu3gA7BsBx+AZSs8e6Hye6CDmc1i2U3igXcXdFh+JzSzTTwsu1X05I5muTyayR3NMnk0mzuaZfLoS2juLKn21rwLTZ0tnbElnj8XXrf847EidzTprK1YmTua2+RRRO5ops+jyNzRTJ1HkbmjmTaPrsgdzXR5dGXuaKbJowy5o5kijzLkjubleZQpdzQvy6OMuaMZnke0ZuCXyG7oauRbuEB26c4h3ITDd5Huvhx+6G4uhx+4m8vZ4WnXDHny6TU44/9WtHTn0JcMAAAAAAAAAICPfw4zm8MvFAJzAAAAAElFTkSuQmCC",
    "58828":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAACVSURBVHhe7doxCgJREETBOYBn82Iey4Mpixssn0/boUgVTDLhi3sGAAAAAODXPWbmvj75OOK8zhNpcY0j0mIXR6TTbWaemzAiXYhUEKkgUkGkgkgFkQoiFUQqiFQQqSBSQaSCSF8IFIgTiBOIE4gTiBOIE4gTiBOIE4gTiBOIE4hTMF4o7CKJszCgKpjgAQAAAAB/6A30YwEohUpLGwAAAABJRU5ErkJggg==",
    "59574":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAKCSURBVHhe7ZrtbdwwEES3gDTgBtxAGnAFriAduAO3kBZSg5tIF2nGwQOOwGGhJSmdSK7secD8OH2QyyG5lKgzE0IIIYQQYjJPZvZqZr/N7MPMPjfEcc7/ul3/LcCUyJCW/t7u/5K8mNm/jUYfEeVQ3pfgh5n92WjkGaJcyr8sz7dp4Rt2phhN1HM5CNo3ZqQuZdIec1ilSLw/XRn8Js9w3t8T6RImkRN6ptXe1YjrW0meetPnpFZCfiSxcl9rRFF+WpgSPuB7vfkbDsJo8mXfy0/XNNSmwFnmFGomEUc6agGPGvbvG3UV7c1xw6kl5qM5p4do1I7qlEPwIukDLBrdk7WRO7JjdlELcgbRKBrdOd1ESy/HZxDlIo6nINq+mNWDLOu+bkRcKfCBFc16HiHX+LoRC0cKfGBFM/F1r4ghxAe1Ijhf94oYQnxQK4Lzda+IIcQHVbQ6B6VJ0tEqNmvfOFrFZj1mNFn9HMSLsK8b8bkoBQTigyuaQfQkneZb2sp3sWh6pXkGKkRv8/TuyJfGqN4006tQe2EdlYui3INGdspholyAzp5qKzrkYVp70meZVDMHpUnOW7S+ajy6BVGbVujsve/TYe7Xphri/N7RxGoVJeSidCtXRO+XVYxiRNF4n1T5zXFGRMvwolT70C16TRqp9J+iZ/y7g/JreS+9SSP/H8RyXqamP3ev9CYB+aQ3l7REOX4rxV/jdQmTgNUr2h5pifui1c9fu6XLmARMDRrLKkbDfa5ilHCc81znVzlP76JwKZPORiZ1IJM6kEkdyKQOZFIHMqkDmdSBTOpAJnXQMukSf0YfTWSSzLnDmyRzNigmyZwKmCRzhBBCCCGEmMp/3D347omCTbAAAAAASUVORK5CYII=",
    "59390":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAHnSURBVHhe7ZrdTcQwEIS3ABqgAeqgAiqgAzqgBVqgBpqgC5oBjYRfBh+Jsz85++aT5uXi7K5Hjp34bCaEEEIIIYQQQvzl3sxezezDzL5J+A3X0ObmQKd7plwS2t6MUU8dA/YK9y6Nx5zlTXrsdPaoEGsp7jqd9Aoxl+Gt00GvEHMJsPpw56K0xMr23OlYlBC7FC6gycN7J16UELsULqDJw1cnXpQQuxQuoMkDx4pWKZw8ogiOFa1SOHlEEXrENhj5KB0VYpfCBTR50DK/wVIvilxAk5cpPjU4QbT+I2MUhY8eThCtLSL2gppS9oQ4SbT2EGFSijmAE0VrLx6T0swBnCxaI2D+GJm40TZ8zmE4abSOgE6/XHiZxG+4lm7MCFykp/NLwsbIIIKNkUEEGyODCDZGBhFsjAwi2JgMgx5+X/iwhGPTHcv5ZycnfsM1tEFb3IN7T4WLjDAIncK+Te9d56hgGmKWG8aFNI3Szv1kbrc2Icc054jwGPQelyohd+r32lFQVMVo2SvUchVGYQ44c8RsCbWVz1MNz7ZFtcpHU+RhqCqVHbrKOAxVpZJDV1hSOfEsQu3pXNNqNaqSv6o56WxKhxPOpnQ44WxKhxPOpnQ44WxKhxPOpnQ44WwSQgghhBBCCHEiP9orkY6hbj0wAAAAAElFTkSuQmCC",
    "58131":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAADOSURBVHhe7dDLCcMwFEVBFZDa0ljKSmEJgjwwxv9YRpZmQBtt7uOkBAAAAAAAAFDQY/xR0JVbp3illN4XHZ438lbevIV86Of3SkeKOLFXfaRhnNKRxnGqjzQVp1SkuThVR3pOHFoi0lqc/PItVSod6dZxQqlITcQJZ0dqKk44K1KTccK/kZqOE45G6iJO2Bupqzhha6Qu44QtkbqNE9YiLb3m44QjkbqJE/ZE6i5O2BKp2zhhKVL3ccJUJHFGhpHEmZHDiAMAAAAAAAAX+wJs1QEoNUH4TAAAAABJRU5ErkJggg==",
    "60007":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAJISURBVHhe7ZyBjRMxEEWnAOqgARqgAiqgAzqgBVqgBpqgC5oBjXSRTk9Zvr/X3pUnftKTotz3181qc8k6q4vYbDabzWbj8yUifkXEX2FmMvsyfGg8MDTX5Nry/H4yfKu5tjRfnwztmh1lOXP2PCx9FnHYXsvCQdXAzKn88nBQNTBzKr88HFQNzJzKLw8HVQMzp/LLw0HVwMyp/PJwUDUwcyq/PBxUDcycyi8PB1UDM6fyy8NB1cDMqfxtfIuIP09+0VEewdwoc5ac6TS5vTDi+kl5BHOjzdlObaFccXDSI5ibYffFb+7isWyWRzA3y64dy55dv16PYG6WOasNS2Z6BHMztWFBdW1YUF0bFlTXhgXVtWFBdW1YUF0bFlTXhgXVtWFBdW1Y0OvPiPj4rjcf53PMKV24XmnDgh5/sPQd+TPm/6cL1yttWOCam1IKZxPOheuVNixw/c7CJ2SG64504XqlDQtcW7Y0M8N1R2bWkeuVNixwHX0GzdaGBa6j/wbN1oYFPY58F5utDQt6HfU5aLY2LLhbF65X2rDgbl24XmnDgh7zpZRvuZ8j4tOb+Tifc19mLlyvtGFBq48741u+scxM6x33LlyvtGFBi11fwL2hvqjkB0El1yttWKA8c3AeqIM0UxsWKEfB3qu0YYFyFOy9ShsWKEfB3qu0YUF1bVhQXRsWVNeGBdW1YUF1bVhQXRsWVNem5QKyil33KN55XXS13deRV90nfafd90knV91pf5en77R/0LqptYov9+8uNpvNZvOK/AOB6uxMlFFjTgAAAABJRU5ErkJggg==",
    "59485":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAHSSURBVHhe7ZvRiRtBEAUnACfgBC4B5+EIHNrF4CQuMJv+EIhi8dNx1RrTmoKCQ1rV9Cyn1desdTgchvNzrfW+1voD67V672V5W2t9XNwYWtfUtS9FbZg3IvkyN+n7xeYftT47nt8XG3/U+uxoflxs+rNW47+mflkeebh+1l93a9TffP+r1sytv4rfvvj1+Jf3N+dGx00qaw+1F52um1NeDVyv8TpL/VlW/5pcxPTZN6hUv24dz5x7n/kVu1l70mC8w+6H9JUaDE9Rg+EpajA8RQ2Gp6jB8BQ1GJ6iBsPJXXCOpAbDyV1wjqQGw8ldcI6kBsPJXXCOpAbDyV1wjqQGw8ldcI6kBsNT1GB4ihoMT1GD4SlqMDxFDYanqMFwchecI6nBcHIXnCOpwXByF5wjqcFwchecI6nBcHIXnCOpwXByF5wjqcHwFDUYnqIGw1PUYHiKGgxPUYPhKWownOyAaxhqMJzsgGsYajCc7IBrGGownOyAaxhqMJzsgGsYajCc7IBrGGowPEUNhqeowfAUNRieogbDU9RgeIoaDE9Ro/swyw7Vwyzdx6F2qB6HKjoP1D1b/UBd0Xkk85m2Hcm80XWot9v2Q72Hw+FwOBwOhxfiLw/GgDSHr0FsAAAAAElFTkSuQmCC",
    "59530":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAGnSURBVHhe7ZbRTcNQEARdAA3QAA3QBwXRQlqgBpqgMNBJeZK1smQmOXvP9o00P0kuXu/XTlPTNE3TNE3THIDb3WaBKOb3bpc042Wapu9ZOcP4LL67NFHAz0I5w/jusiW9rZQzLyl+eynihbWINS9T0vvCy//XuD01HwsvTY3/OCUZ5QxPV9Lnwks+a/znKZgPwGwPPShjv3wtvFS28YzDbaW1AZjtoQbl687lDOOZ8ezSPDIAsy07KCuUMyxXUubGybLMVqpYztBe0hYDMFvboNxyAGa766DcawBmu8ug3HsAZrvpoHQNwGw3GZSVNk6WaVvpjOUMny6p8sbJ8uGtdIVyhg+XtIY+qKo2NEhVbWiQqtrQIFW1oUGqakODVNWGBiFS9J5oQ4MQKXpPtKFBiBS9J9rQIESK3hNtaBAiRe+JNjQIkaL3RBsahEjRe6INDUKk6D3RhgYhUvSeaEODECl6T7ShQYgUvSfa0CBEit4TbWgQIkXviTY0CJGi90QbGoRI0XuiDQ1CpOg90YYGIVL0nmhDgxApek9smqZpmqZpmqZpDsQfnBc4MVUaZZ4AAAAASUVORK5CYII=",
    "59645":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAPxSURBVHhe7ZuLjRQxDIZTAA3QAA3QABVQAR3QAS3QAjXQBF3QzKHvdEaDb+zYTuaxXD7pl9DuxJNk/Mpw29pisVgsFos471prH1trX1trP1prP1trv1prT0p8xndcw7WMYex/yfvW2hdjI7LCBraw+fB8evECvchZwjae9XAw6RneEtXDbBQ5gpyhF3CWuPdt8xThpCd8lZjLrfi2M0lPhB9jWIgXGnzHNVybDVnGXE4mpH5PqD5SDbGl7e/p+5Uhx40jT5XFfNaDJ4DNyEYxx9M3Kbo5NHhHwz30fbVO36ReWDGhD3rQgXCv3gNjzqfQS8hXldpIPjw8cfdKOUkxA0mXENnrtvmM77JJnTloW1sd1gIwUX2zrTKbg63eQrTtzEb1bB/i4Z77ZuKb6qPHR5WphrPmG4KGTd9ElKkQI5sjim5Sr9J6DWoar9+IVqsZmyOKbhJz02NFbN4UvMQc7XN6+auiaE7y+qQpCXuvwiC8KkovafL91uX5d2RMFCsCWNsQ3pOPurlnA3kh6oUIinqRF95RG7twMNQGUcZ7LBvI2xzB2yRsR7G8KGPjFVYVyBi1QjSav8DKI5kQsR5UOVlTJrUxUcYtrSeXsWGFacaTLRso2qb8g9X7ZHdcjxdl0eMrdqyIKPVEllsffuAz0POobJB10M6E+1+sVn1K75DEStSZHARWT1c6eljJteSOg1gPK1MswEob2Y1+xorXs/F6mEpy1TZQNq8+o42IzsTbnKz3CNpOeV3aQNlQATzDSqgoc8zQaFvldWkDZUNJSMhW74RK4bBB2yuvSxsoG0pgVSvRjPfd2mZ5XWcnaRbuec5IWG3RdlHJK88u80flnC1Ty7zVexzRKHrnpMwr3R5TG8UzjxrWSRtlDrU9LC8tHTUsdyzFawcrnGeFlmDl1VLamPW6I4KVnCMv1KJ4YVwOYWvHq12shbYvmokVxkMRYRnNvKi6C5aXDj1szy2jL+3vgHemG04XVgJ9JC+yvKfU/2is3gGVyuMO2q5oBla7gqb1dFayRjMqjbYpGsU72w0lZ43VE8mNymXyBW1TNMKpf7wA1tEDlVr1DdqeaIQj57uL1ziika5X2xJV6f2//qjHm3gJG1U3SdsRVehtzrTEbGEd+EQzXmpV4J5eWKEjDtq79CZCcpxR3aLc6s+AoVchRLP6JA+vzxHNqLRpopv0Jn+KIHBj6yiixWLO/jHLVfnwFb3ErcVTfRM/h9rSawHO1OGlvAoh0KtwR+o2IdWD0IjmiRki/LxQvS1UmmgSrwjbtw2nDFJ9sol2T9gYrYa3hhxBONDgkTPwgr2N4zO+4xquZcxD5JfFYrFYLO7BH9ScDgBZEus5AAAAAElFTkSuQmCC",
    "57670":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAF8SURBVHhe7dvBae1QEATRG4BjcyLOzUk4MBuB36agGS/KCA19oHZDfz3xvdQ5VVVVVVWCt3POxznn65zz/bCuZ37nDzJdL+eJL4Z9/v4W1ZaX8+p6Sarrz4r/yNNT/9w2/e95df0mDce3pOHwljQc3pKGw1vScHhLGg5vScPhLWk4bJfwzk7DYbuEd3YaDtslvLPTcNgu4Z2dhsN2Ce/sNBy2S3hnp+GwXcI7Ow2H7RLe2Wk4bJfwzk7DYbuEd3YaDtslvLPTcNgu4Z2dhsNTd+FzTGk4PHUXPseUhsNTd+FzTGk4PHUXPseUhsNTd+FzTGk4PHUXPseUhsN2Ce/sNBy2S3hnp+GwXcI7Ow2H7RLe2Wk4bJfwzk7DYbuEd3YaDtslvLPTcNgu4Z2dhsN2Ce/sNBy2S3hnp+GwXcI7Ow2H7RLe2Wk4vCUNh7ek4fCWNBzekobDW9JweEsaDm9J049ZBv0catAP6v5gy0v6l08yX/pRb1VVVVXV5QcMZvW4tE1iJwAAAABJRU5ErkJggg==",
    "59381":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAJFSURBVHhe7ZuBTcMwFET/ACzAAizAAkzABGzABqzACszAEmzBMqCTGik62bF/m3+xm/+kk6o2yV1+bNeJHLMkSZIkSZJwXszs/SJ8Ti48mNmPmf2R8B1+Oz3fheIswm+nBl2Ji8I6dXfDeMMFYWGb05IFapAFqvBqZl+FYtSEbbHP3dPTYlq6yxb1bGa/hZO9VjgWjnkXoGvwCe6l6bvdR+Gk9hY8psTTcjBj/lzdi+Hz1gybNV1LeiqcBAsF6DkxbNNTLHhOQ+nmc6033qED7MPHWQueU9D6K7/lSrda5vBTADye4NB7FWehVaShH5FsDczXdKsaW92tZ1w7jNrYg4nd3tQmnsOORY+FsJFXdau1IstwbAWOgn0WRVyQm6nNmjHpiwLHZj9oyNl1bTIXeTVrrXbIZ9m1QTPyrhvHZj8o4k/hZjjkosh5yda8azg4oCoo+6l83XBAVVD2U/m64YCqoOyn8nXDAVVB2U/l64YDqoKyn8rXDQdUBWU/la8bDqgKyn4qXzccUBWU/VS+bjigKij7qXzdcEBVUPZT+brhgKqg7KfydcMBVUHZT+XrhgOqgrKfytcNB1QFZT+VrxsOqArKfipfNxxQFZT9VL4uas+GFUHZb1Hks3AXW8U5skBDFKlVnKMLdGiReooziuRFmqk4i2RFmrE4iyRFYtPZFA4bzqZw2HA2JUmSAB4bWjodteUyJQ25nCWa1nrqtYZf/xxFbVXsWsOuWlVQe2d+XZzIBVjTwC+s9L7okiRJkiRJlX8ICoa+a5eD/QAAAABJRU5ErkJggg==",
    "58834":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAABxSURBVHhe7dYhDgAwAAKx/f/Tm0czQ9rkLJpzAAAAAADa7mg1ObxSTQ6vVJPDK9Xk8Eo1ObwSAAD8lQ90pZocXqkmh1eqyeGVanJ4pZocXgkAAP7KB7pSTQ6vVJPDK9Xk8Eo1ObxSTQ6vBAAAAABQ9AAIEshilLYWAQAAAABJRU5ErkJggg==",
    "59670":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAHySURBVHhe7ZvBTcRAEAQ3AOIgHCIgA3IjCbIgGdA+/CkdslZUr25HU1L/Rt1ly1+P0TRN0zTNGD9/JA33du0uQ8FdotzbtbsMBXeJcm/X7jIU3CXKvV27y1Bwlyj3du0uQ8FdotzbtfuQlzHGxxjj+4HQs+drjPHOBzKZL2eOcPi0zGeYz6JT4eVcmc+iMj9NjpyeNz7kf6j09VxRvyKWV4kGi6tEg8VVosHiKtFgcZVosLhKNFhcJRosrhINFleJBourRIPF+kAYeuv+LNYHwtBb92exPhCG3ro/i/WBMPTW/VmsD4Sht+7PYn0gDL11fxbfDfDutPtlWHw3wLvT7pdh8d0A7067X4bFdwO8O+1+GRbfDfDutPtlWHw3wLvT7pdhsT4Qht66P4v1gTD01v1ZrA+Eobfuz2J9IAy9dX8W6wNh6K37s1gfCENv3Z/F+kAYeuv+LNYHwtBb92exPhCG3ro/i/WBMPTW/VmsD4Sht+7PYn0gDL11fxbrA2HorfuzWB8IQ2/dn8X6QBh66/4s1gfC0Fv3Z7E+EIbeuj+L9YEw9Nb9WawPhKG37s9ifSAMvXV/FusDYeit+7O4SjT6Z5Yb5l+GHDg96t+HVf42vKJ+PRevRV7SZ+qXzIv5ac4RDj97prP6l2HTNE3TPDe/gl2HKevpNJ4AAAAASUVORK5CYII=",
    "61958":  "iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAI1SURBVHhe7ZhBbtxQDEN939ytV2zgXfAg4YusHLkDPYAr0RzSm5nkupZlWZblE/n7D5qCPRTJMEDRFOyhSIYBiqZgD0UyDFA0BXsokmGAoinYQ5EMAxRNwR6KZBhgB70M7rF3McAOehncY+9igB30MrjH3sWAKIg3Vxn0uapkyjAgCuLNVQZ9riqZMgyIgnhzlUGfq0qmDAOiIN5cZdDnqpIpw4AoiLc/13V9HXR7+FwGfR35vEWeEgyIgni7C564PXwug76OfN4iTxv8kI4BP6GvO/9xWKR7AH3d+Y/DIt0D6OvOfxwW6R5AX3f+47BI9wD6uvMfh0W6B9DXnf84LNI9gL7u/MdhkY4fcj+hrzv/cVjEVQZ9rsZgEVcZ9Lkag0VcZdDnagwWcZVBn6tlWZZlWWT4deoqg777TwlS8YzBcq4y6IvGVzxjsJyrDPqi8RXPGCznKoO+aHzFMwbLdf87gs+6GoNDK2VuD5+rUnm24vk1WGRfEGCRfUGARfYFARbpfkH0RfkVzxhOuX1BBz7mBfGDozG8VcpNvyD6Tx1SGBAF8fY//FDkZ586pDAgCuLNVZV77OnZk4e3yFOCAVEQb66qnMZXPLxFnhIMiIJ4c1XlNL7i4S3ylGBAFMSbqyqn8RUPb5GnBAPsoJfBPfYuBthBL4N77F0MsINeBvfYuxigaAr2UCTDAEVTsIciGQYomoI9FMkwQNEU7KFIhgGKpmAPRTIMUDQFeyhalmVZlg/jG+m5p6C7eoA2AAAAAElFTkSuQmCC"
};
