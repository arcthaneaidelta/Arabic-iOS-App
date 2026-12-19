import React, { useState } from 'react';
import {
  FileDown,
  ShieldCheck,
  Clock,
  PlaySquare,
  Timer,
  Users,
  BarChart3,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { jsPDF } from 'jspdf';
import { useSakina } from '../context/SakinaContext';
import {
  WELLBEING_CHART_DATA,
  SHORTS_COMPARISON_DATA,
  BLOCKED_CATEGORY_DISTRIBUTION,
} from '../data/mockData';
import { Badge, Modal, formatMinutes } from '../components/ui/SakinaPrimitives';

export const ReportsPage: React.FC = () => {
  const { state, t, showToast } = useSakina();
  const [range, setRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [memberFilter, setMemberFilter] = useState<string>('all');
  const [metricDetail, setMetricDetail] = useState<null | {
    title: string;
    value: string;
    summary: string;
    points: string[];
  }>(null);
  const [exporting, setExporting] = useState(false);

  const memberMultiplier = memberFilter === 'all' ? 1 : memberFilter === 'layan' ? 0.65 : memberFilter === 'omar' ? 0.5 : 0.85;

  const trendData = WELLBEING_CHART_DATA[range].map((d) => ({
    label: state.language === 'ar' ? d.labelAr : d.labelEn,
    screenMins: Math.round(d.screenMins * memberMultiplier),
    focusMins: Math.round(d.focusMins * memberMultiplier),
    blocked: Math.max(1, Math.round(d.blocked * memberMultiplier)),
  }));

  const shortsData = SHORTS_COMPARISON_DATA.map((d) => ({
    day: state.language === 'ar' ? d.dayAr : d.dayEn,
    previous: Math.round(d.previous * memberMultiplier),
    current: Math.round(d.current * memberMultiplier),
  }));

  const totalBlocked = trendData.reduce((s, d) => s + d.blocked, 0);
  const avgScreen = Math.round(trendData.reduce((s, d) => s + d.screenMins, 0) / trendData.length);
  const totalFocus = trendData.reduce((s, d) => s + d.focusMins, 0);

  const handleExportPdf = () => {
    setExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1240;
      canvas.height = 1754;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const isAr = state.language === 'ar';
      ctx.fillStyle = '#F7F6F0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Header Banner
      ctx.fillStyle = '#244C3C';
      ctx.fillRect(0, 0, canvas.width, 230);

      ctx.fillStyle = '#FEFDF9';
      ctx.textAlign = isAr ? 'right' : 'left';
      const xEdge = isAr ? 1160 : 80;
      ctx.font = 'bold 52px "IBM Plex Sans Arabic", Inter, sans-serif';
      ctx.fillText(isAr ? 'سَكِينَة — تقرير التوازن الرقمي' : 'SAKINA — Digital Wellbeing Report', xEdge, 105);

      ctx.fillStyle = '#E9EEE6';
      ctx.font = '26px "IBM Plex Sans Arabic", Inter, sans-serif';
      const periodLabel =
        range === 'daily'
          ? t('التقرير اليومي', 'Daily Summary')
          : range === 'weekly'
          ? t('التقرير الأسبوعي', 'Weekly Summary')
          : t('التقرير الشهري', 'Monthly Summary');
      ctx.fillText(`${periodLabel}  •  ${new Date().toISOString().slice(0, 10)}`, xEdge, 165);

      // Summary Metric Cards
      const metrics = [
        { label: t('إجمالي المحاولات المحجوبة', 'Blocked Attempts'), val: `${totalBlocked}` },
        { label: t('متوسط وقت الشاشة', 'Avg. Screen Time'), val: formatMinutes(avgScreen, state.language) },
        { label: t('إجمالي وقت التركيز', 'Total Focus Time'), val: formatMinutes(totalFocus, state.language) },
        { label: t('انخفاض الفيديوهات القصيرة', 'Short-Video Reduction'), val: '-68%' },
      ];

      metrics.forEach((m, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = 80 + col * 555;
        const cy = 290 + row * 185;
        ctx.fillStyle = '#FEFDF9';
        ctx.strokeStyle = '#E7E7DE';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx, cy, 525, 155, 22);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#858A83';
        ctx.textAlign = isAr ? 'right' : 'left';
        ctx.font = '24px "IBM Plex Sans Arabic", Inter, sans-serif';
        ctx.fillText(m.label, isAr ? cx + 490 : cx + 35, cy + 56);

        ctx.fillStyle = '#244C3C';
        ctx.font = 'bold 46px "IBM Plex Sans Arabic", Inter, sans-serif';
        ctx.fillText(m.val, isAr ? cx + 490 : cx + 35, cy + 120);
      });

      // Visual Bar Summary
      const chartY = 710;
      ctx.fillStyle = '#FEFDF9';
      ctx.strokeStyle = '#E7E7DE';
      ctx.beginPath();
      ctx.roundRect(80, chartY, 1080, 440, 24);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#292F2B';
      ctx.textAlign = isAr ? 'right' : 'left';
      ctx.font = 'bold 30px "IBM Plex Sans Arabic", Inter, sans-serif';
      ctx.fillText(t('ملخص التركيز مقابل وقت الشاشة', 'Focus vs. Screen Time Overview'), isAr ? 1120 : 120, chartY + 62);

      const maxVal = Math.max(...trendData.map((d) => Math.max(d.screenMins, d.focusMins)), 100);
      const barAreaWidth = 960;
      const stepW = barAreaWidth / trendData.length;
      trendData.forEach((d, i) => {
        const bx = 140 + i * stepW;
        const hScreen = (d.screenMins / maxVal) * 240;
        const hFocus = (d.focusMins / maxVal) * 240;

        ctx.fillStyle = '#C9CFC4';
        ctx.fillRect(bx, chartY + 350 - hScreen, 26, hScreen);

        ctx.fillStyle = '#244C3C';
        ctx.fillRect(bx + 32, chartY + 350 - hFocus, 26, hFocus);

        ctx.fillStyle = '#5B625C';
        ctx.textAlign = 'center';
        ctx.font = '20px "IBM Plex Sans Arabic", Inter, sans-serif';
        ctx.fillText(d.label, bx + 29, chartY + 392);
      });

      // Privacy-conscious footer box
      ctx.fillStyle = '#E9EEE6';
      ctx.beginPath();
      ctx.roundRect(80, 1210, 1080, 210, 24);
      ctx.fill();

      ctx.fillStyle = '#244C3C';
      ctx.textAlign = isAr ? 'right' : 'left';
      ctx.font = 'bold 28px "IBM Plex Sans Arabic", Inter, sans-serif';
      ctx.fillText(t('تقرير يحترم الخصوصية', 'Privacy-Conscious Summary'), isAr ? 1120 : 120, 1270);

      ctx.fillStyle = '#536B55';
      ctx.font = '23px "IBM Plex Sans Arabic", Inter, sans-serif';
      ctx.fillText(
        t(
          'يعرض هذا التقرير مؤشرات العادات الرقمية والتقدم العام فقط دون تضمين سجل تصفح تفصيلي.',
          'This report presents habit trends and protection milestones only—excluding raw browsing history.'
        ),
        isAr ? 1120 : 120,
        1330
      );
      ctx.fillText(
        t(
          'بيانات تجريبية مُنشأة محليًا من نموذج سكينة التفاعلي.',
          'Simulated summary generated locally by the Sakina interactive prototype.'
        ),
        isAr ? 1120 : 120,
        1375
      );

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
      pdf.save(`sakina-report-${range}.pdf`);
      showToast(t('تم تصدير تقرير PDF بنجاح.', 'PDF report downloaded successfully.'));
    } catch {
      showToast(t('تعذّر إنشاء ملف PDF في هذا المتصفح.', 'Could not generate PDF in this browser.'), 'warning');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <Badge tone="sage" className="mb-2">{t('مركز التقارير', 'Analytics Center')}</Badge>
          <h2 className="text-2xl font-semibold text-app-primary">{t('التقارير والرؤى الرقمية', 'Reports & Digital Insights')}</h2>
          <p className="text-sm text-app-secondary mt-1">
            {t('اضغط على أي مؤشر لعرض التفاصيل، أو صدّر ملخصًا بصيغة PDF.', 'Click any metric for a detailed breakdown, or export a clean PDF summary.')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Date Range */}
          <div className="inline-flex p-1 rounded-xl bg-app-main border border-app text-xs">
            {(['daily', 'weekly', 'monthly'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`px-3.5 py-1.5 rounded-lg font-bold cursor-pointer ${
                  range === r ? 'bg-[#0F3D2E] text-white' : 'text-app-secondary hover:text-app-primary'
                }`}
              >
                {r === 'daily' ? t('يومي', 'Daily') : r === 'weekly' ? t('أسبوعي', 'Weekly') : t('شهري', 'Monthly')}
              </button>
            ))}
          </div>

          {/* Member Filter */}
          <select
            value={memberFilter}
            onChange={(e) => setMemberFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-app-main border border-app text-xs font-medium text-app-primary"
          >
            <option value="all">{t('الجميع (العائلة)', 'All Members')}</option>
            {state.familyMembers.map((m) => (
              <option key={m.id} value={m.id}>
                {t(m.nameAr, m.nameEn)}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={exporting}
            onClick={handleExportPdf}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs sm:text-sm font-medium hover:bg-[#1D3E31] cursor-pointer disabled:opacity-60"
          >
            <FileDown className="w-4 h-4 text-[#B69B68]" />
            <span>{exporting ? t('جارٍ التصدير...', 'Exporting...') : t('تصدير PDF', 'Export PDF')}</span>
          </button>
        </div>
      </div>

      {/* Clickable Overview KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: <ShieldCheck className="w-4 h-4 text-[#244C3C]" />,
            titleAr: 'الأحداث المحمية والمحجوبة',
            titleEn: 'Protected & Blocked Events',
            value: `${totalBlocked}`,
            summaryAr: 'تمت تصفية جميع المحاولات تلقائيًا وفق مستوى الحماية النشط.',
            summaryEn: 'All attempts were filtered automatically under your active protection tier.',
            pointsAr: ['مواقع بالغين: ٣٨٪', 'محتوى صريح: ٢٤٪', 'روابط خطرة: ١٦٪'],
            pointsEn: ['Adult domains: 38%', 'Explicit media: 24%', 'Dangerous links: 16%'],
          },
          {
            icon: <Clock className="w-4 h-4 text-[#536B55]" />,
            titleAr: 'متوسط وقت الشاشة',
            titleEn: 'Average Screen Time',
            value: formatMinutes(avgScreen, state.language),
            summaryAr: 'انخفاض تدريجي ومستقر مقارنة بالأسابيع السابقة.',
            summaryEn: 'Steady downward trend compared to previous periods.',
            pointsAr: ['أهدأ يوم: الخميس', 'أعلى وقت استخدام: المساء', 'ضمن الهدف اليومي'],
            pointsEn: ['Calmest day: Thursday', 'Peak window: Evening', 'Within daily goal'],
          },
          {
            icon: <Timer className="w-4 h-4 text-[#244C3C]" />,
            titleAr: 'إجمالي وقت التركيز',
            titleEn: 'Total Focus Time',
            value: formatMinutes(totalFocus, state.language),
            summaryAr: 'ساعات تركيز صافية دون مقاطعة الفيديوهات القصيرة.',
            summaryEn: 'Uninterrupted focus time free of short-form feeds.',
            pointsAr: ['متوسط الجلسة: ٣٥ دقيقة', 'نسبة الإتمام: ٩٢٪', 'استمرارية ٦ أيام'],
            pointsEn: ['Avg session: 35 mins', 'Completion rate: 92%', '6-day streak'],
          },
          {
            icon: <PlaySquare className="w-4 h-4 text-[#8A7042]" />,
            titleAr: 'انخفاض المحتوى القصير',
            titleEn: 'Short-Video Reduction',
            value: '-68%',
            summaryAr: 'وفرت أكثر من ٤ ساعات أسبوعيًا بفضل تقييد Reels وShorts.',
            summaryEn: 'Saved over 4 hours weekly through Reels and Shorts boundaries.',
            pointsAr: ['TikTok: محجوب بالكامل', 'Instagram Reels: ١٢ د/يوم', 'YouTube Shorts: ٦ د/يوم'],
            pointsEn: ['TikTok: Fully restricted', 'Instagram Reels: 12m/day', 'YouTube Shorts: 6m/day'],
          },
        ].map((kpi, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() =>
              setMetricDetail({
                title: t(kpi.titleAr, kpi.titleEn),
                value: kpi.value,
                summary: t(kpi.summaryAr, kpi.summaryEn),
                points: state.language === 'ar' ? kpi.pointsAr : kpi.pointsEn,
              })
            }
            className="rounded-2xl bg-app-surface border border-app p-5 text-start shadow-sakina hover:border-[#244C3C]/40 transition-all cursor-pointer space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-app-muted">{t(kpi.titleAr, kpi.titleEn)}</span>
              {kpi.icon}
            </div>
            <p className="text-2xl font-semibold text-app-primary tabular-nums">{kpi.value}</p>
            <p className="text-[11px] text-[#244C3C] dark:text-[#A8B6A0]">{t('عرض التفاصيل', 'Inspect breakdown')}</p>
          </button>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Screen Time & Focus Trend */}
        <div className="lg:col-span-7 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-semibold text-app-primary inline-flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#244C3C]" />
                <span>{t('اتجاه وقت الشاشة والتركيز', 'Screen Time & Focus Trends')}</span>
              </h3>
              <p className="text-xs text-app-muted mt-0.5">{t('تتحدث الرسوم تلقائيًا حسب الفترة المختارة', 'Updates dynamically by selected date range')}</p>
            </div>
          </div>
          <div className="h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E7DE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="screenMins" name={t('الشاشة', 'Screen')} stroke="#858A83" fill="#A8B6A0" fillOpacity={0.22} />
                <Area type="monotone" dataKey="focusMins" name={t('التركيز', 'Focus')} stroke="#244C3C" fill="#244C3C" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Blocked Category Distribution */}
        <div className="lg:col-span-5 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col justify-between">
          <div>
            <h3 className="text-base font-semibold text-app-primary">{t('توزيع الفئات المحجوبة', 'Blocked Category Distribution')}</h3>
            <p className="text-xs text-app-muted mt-0.5">{t('نسبة المحاولات التي تمت تصفيتها حسب الفئة', 'Share of filtered events by category')}</p>
          </div>
          <div className="h-52 w-full my-2" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={BLOCKED_CATEGORY_DISTRIBUTION}
                  dataKey="value"
                  nameKey={state.language === 'ar' ? 'nameAr' : 'nameEn'}
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {BLOCKED_CATEGORY_DISTRIBUTION.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {BLOCKED_CATEGORY_DISTRIBUTION.map((c, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-app-secondary truncate">{t(c.nameAr, c.nameEn)}</span>
                <span className="ms-auto font-semibold text-app-primary">{c.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Short-Video Weekly Bar Comparison */}
        <div className="lg:col-span-12 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-base font-semibold text-app-primary inline-flex items-center gap-2">
                <Users className="w-4 h-4 text-[#244C3C]" />
                <span>{t('مقارنة الفيديوهات القصيرة (السابق مقابل الحالي)', 'Short-Video Comparison (Previous vs. Current)')}</span>
              </h3>
            </div>
          </div>
          <div className="h-56 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={shortsData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E7DE" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="previous" name={t('السابق', 'Previous')} fill="#D6D8CF" radius={[6, 6, 0, 0]} />
                <Bar dataKey="current" name={t('الحالي', 'Current')} fill="#244C3C" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Metric Breakdown Modal */}
      <Modal
        open={Boolean(metricDetail)}
        onClose={() => setMetricDetail(null)}
        title={metricDetail?.title}
      >
        {metricDetail && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#E9EEE6]/70 dark:bg-[#25302A] flex items-center justify-between">
              <span className="text-xs text-app-secondary">{t('القيمة الحالية', 'Current Value')}</span>
              <span className="text-2xl font-semibold text-[#244C3C] dark:text-[#E9EEE6]">{metricDetail.value}</span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">{metricDetail.summary}</p>
            <ul className="space-y-2 text-sm text-app-primary">
              {metricDetail.points.map((p, i) => (
                <li key={i} className="p-3 rounded-xl bg-app-main border border-app">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </div>
  );
};
