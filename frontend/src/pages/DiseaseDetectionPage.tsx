import React, { useRef, useState } from 'react';
import {
  Camera,
  Image as ImageIcon,
  Sparkles,
  CheckCircle2,
  ShieldAlert,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { useAppStore, DiseaseReport } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';

const PREDICT_API_URL = 'http://127.0.0.1:8000/predict';

const CROP_NAME_MAP: Record<string, string> = {
  Apple: 'Apple',
  Blueberry: 'Blueberry',
  Cherry: 'Cherry',
  Corn: 'Corn (Maize)',
  Grape: 'Grape',
  Orange: 'Orange',
  Peach: 'Peach',
  Pepper: 'Pepper',
  Potato: 'Potato',
  Raspberry: 'Raspberry',
  Soybean: 'Soybean',
  Squash: 'Squash',
  Strawberry: 'Strawberry',
  Tomato: 'Tomato',
};

function formatDiseaseLabel(rawClassName: string) {
  return rawClassName.replace(/___/g, ' — ').replace(/_/g, ' ');
}

function getCropName(rawClassName: string) {
  const cropKey = rawClassName.split('___')[0];
  return CROP_NAME_MAP[cropKey] ?? cropKey;
}

function getTreatmentAdvice(rawClassName: string) {
  const normalized = rawClassName.toLowerCase();

  if (normalized.includes('healthy')) {
    return 'No major disease detected. Keep routine monitoring, balanced fertilization, and timely irrigation.';
  }

  if (normalized.includes('late_blight')) {
    return 'Remove infected leaves, improve airflow, avoid overhead irrigation, and use a recommended fungicide under local guidance.';
  }

  if (normalized.includes('early_blight')) {
    return 'Remove affected foliage, rotate crops, and apply a recommended fungicide as advised by an agronomist.';
  }

  if (normalized.includes('leaf_mold')) {
    return 'Improve ventilation, reduce leaf wetness, and spray a suitable fungicide if required.';
  }

  if (normalized.includes('yellow_leaf_curl_virus')) {
    return 'Remove infected plants, control whiteflies, and use virus-free seedlings.';
  }

  if (normalized.includes('bacterial_spot')) {
    return 'Remove infected parts, avoid overhead watering, and use copper-based sprays only if recommended locally.';
  }

  if (normalized.includes('powdery_mildew')) {
    return 'Remove infected parts, increase sunlight and airflow, and use sulfur or approved fungicide if needed.';
  }

  if (normalized.includes('rust')) {
    return 'Remove volunteer hosts, avoid excess moisture, and follow a suitable fungicide schedule.';
  }

  if (normalized.includes('scab')) {
    return 'Sanitize fallen leaves, prune for airflow, and use a suitable fungicide program.';
  }

  if (normalized.includes('black_rot')) {
    return 'Prune infected parts, maintain orchard sanitation, and consult a local agriculture expert for fungicide guidance.';
  }

  if (normalized.includes('esca')) {
    return 'Remove badly affected vines, avoid plant stress, and seek crop-specific guidance from an agronomist.';
  }

  return 'Consult your local agriculture officer for crop-specific treatment. Remove affected parts and follow label instructions for any spray.';
}

function buildReportFromPrediction(
  rawClassName: string,
  confidence: number,
  imageUrl: string,
): DiseaseReport {
  return {
    id: Math.random().toString(36).substring(2, 9),
    cropName: getCropName(rawClassName),
    diseaseName: formatDiseaseLabel(rawClassName),
    confidence: Number(confidence.toFixed(2)),
    treatment: getTreatmentAdvice(rawClassName),
    date: new Date().toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    imageUrl,
  };
}

export const DiseaseDetectionPage: React.FC = () => {
  const { t } = useTranslation();
  const { addDiseaseReport, diseaseHistory, addToast } = useAppStore();
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseReport | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Mock scan trigger for demo shortcuts only
  const handleScan = (type: 'blast' | 'blight' | 'borer') => {
    setAnalyzing(true);
    setResult(null);

    const mockReports = {
      blast: {
        cropName: 'Paddy (Rice)',
        diseaseName: 'Rice Blast (Magnaporthe oryzae)',
        confidence: 94.8,
        imageUrl:
          'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=200&auto=format&fit=crop&q=60',
        treatment:
          'Organic: Spray fermented Cow Urine + Neem decoction weekly. Chemical: Apply Tricyclazole 75 WP at 0.6 grams/liter of water.',
      },
      blight: {
        cropName: 'Tomato',
        diseaseName: 'Late Blight (Phytophthora infestans)',
        confidence: 89.2,
        imageUrl:
          'https://images.unsplash.com/photo-1595855759920-86582396756a?w=200&auto=format&fit=crop&q=60',
        treatment:
          'Organic: Apply Bordeaux mixture (1%) or spray Trichoderma Viride culture. Chemical: Spray Metalaxyl + Mancozeb (2g/L).',
      },
      borer: {
        cropName: 'Tur Dal (Pigeon Pea)',
        diseaseName: 'Pod Borer Damage (Helicoverpa armigera)',
        confidence: 91.5,
        imageUrl:
          'https://images.unsplash.com/photo-1582298538104-fc2c0a5a0028?w=200&auto=format&fit=crop&q=60',
        treatment:
          'Organic: Install 5 pheromone traps per acre. Spray NSKE (Neem Seed Kernel Extract) 5% during pod initiation. Chemical: Spray Emamectin Benzoate 5 SG.',
      },
    };

    const target = mockReports[type];

    // Keep demo shortcut visuals exactly as before
    setSelectedImage(target.imageUrl);

    setTimeout(() => {
      const newReport: DiseaseReport = {
        id: Math.random().toString(36).substring(2, 9),
        cropName: target.cropName,
        diseaseName: target.diseaseName,
        confidence: target.confidence,
        treatment: target.treatment,
        date: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        imageUrl: target.imageUrl,
      };

      setResult(newReport);
      addDiseaseReport(newReport);
      setAnalyzing(false);
      addToast('AI Analysis Complete!', 'success');
    }, 2500);
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    setAnalyzing(true);
    setResult(null);
    setSelectedImage(previewUrl);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(PREDICT_API_URL, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Prediction API failed: ${response.status}`);
      }

      const data = await response.json();
      const rawDisease = String(data.disease ?? 'Unknown');
      const confidence = Number(data.confidence ?? 0);

      const newReport = buildReportFromPrediction(
        rawDisease,
        confidence,
        previewUrl,
      );

      setResult(newReport);
      addDiseaseReport(newReport);
      addToast('AI Analysis Complete!', 'success');
    } catch (error) {
      console.error(error);
      setSelectedImage(null);
      setResult(null);
      addToast('Could not analyze image. Please try again.', 'error');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 py-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleFileSelected}
      />

      {/* Header */}
      <div>
        <h2 className="font-outfit text-2xl font-bold text-brand-900 mb-1">
          {t('disease_title')}
        </h2>
        <p className="text-sm text-slate-500">{t('disease_desc')}</p>
      </div>

      {/* Main Upload / Camera Area */}
      <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
        {!analyzing && !result ? (
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-4 bg-slate-50 hover:bg-slate-50/80 transition-all duration-200">
            <div className="p-4 bg-white rounded-full shadow-sm text-brand-500">
              <Camera size={36} />
            </div>
            <div>
              <h4 className="font-outfit font-bold text-slate-800 text-sm">
                Scan Your Crop Leaf
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                Take a clear picture of the infected leaf showing spots, holes
                or discoloured veins.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 w-full max-w-sm pt-2">
              <button
                onClick={triggerFileUpload}
                className="flex-1 py-3 px-4 bg-brand-500 hover:bg-brand-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-brand-500/10 transition-all duration-200"
              >
                <ImageIcon size={16} />
                <span>{t('upload_leaf')}</span>
              </button>
              <button
                onClick={triggerFileUpload}
                className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-all duration-200"
              >
                <Camera size={16} />
                <span>{t('capture_leaf')}</span>
              </button>
            </div>

            {/* Hackathon Preset Triggers */}
            <div className="pt-4 border-t border-slate-100 w-full mt-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2.5">
                Demo Shortcuts (Instant Scans)
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  onClick={() => handleScan('blast')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold rounded-lg transition-all duration-200"
                >
                  🌾 Rice Blast
                </button>
                <button
                  onClick={() => handleScan('blight')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold rounded-lg transition-all duration-200"
                >
                  🍅 Tomato Late Blight
                </button>
                <button
                  onClick={() => handleScan('borer')}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-bold rounded-lg transition-all duration-200"
                >
                  🐛 Pigeon Pea Pod Borer
                </button>
              </div>
            </div>
          </div>
        ) : analyzing ? (
          // Analyzing skeleton scanner layout
          <div className="border border-slate-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center gap-5 bg-slate-50 relative overflow-hidden h-64">
            {/* Visual crop scanner overlay line */}
            <div className="absolute top-0 left-0 w-full h-full bg-brand-500/5 animate-pulse"></div>
            <div className="animate-scan"></div>

            <RefreshCw size={36} className="text-brand-500 animate-spin" />

            <div>
              <h4 className="font-outfit font-extrabold text-slate-800 text-sm animate-pulse">
                {t('diagnosing')}
              </h4>
              <p className="text-[11px] text-slate-400 mt-1 uppercase tracking-widest font-bold">
                Deploying MobileNetV3 AI
              </p>
            </div>
          </div>
        ) : (
          // Diagnosis Result Card
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-outfit font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                <Sparkles size={16} className="text-brand-500" />
                <span>{t('disease_result')}</span>
              </h3>
              <button
                onClick={() => {
                  setResult(null);
                  setSelectedImage(null);
                }}
                className="text-[10px] font-bold text-brand-500 hover:text-brand-600 flex items-center gap-1"
              >
                Scan Again
              </button>
            </div>

            {/* Layout Split */}
            <div className="flex flex-col md:flex-row gap-5">
              {selectedImage && (
                <div className="h-44 w-full md:w-44 rounded-2xl overflow-hidden shrink-0 border border-slate-200">
                  <img
                    src={selectedImage}
                    alt="Scanned Leaf"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <div className="flex-1 space-y-4">
                <div>
                  <span className="text-[9px] bg-red-100 text-red-600 border border-red-200 px-2 py-0.5 rounded font-extrabold uppercase">
                    Detected Threat
                  </span>
                  <h4 className="font-outfit font-extrabold text-slate-800 text-lg mt-1.5">
                    {result?.diseaseName}
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Affected Crop: <strong>{result?.cropName}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-bold">
                    {t('confidence')}:
                  </span>
                  <span className="px-2 py-0.5 bg-brand-50 text-brand-900 border border-brand-100 text-xs font-bold rounded-lg">
                    {result?.confidence}% Accuracy
                  </span>
                </div>
              </div>
            </div>

            {/* Treatment Panel */}
            <div className="bg-brand-50/50 border border-brand-100 p-5 rounded-2xl">
              <h5 className="font-outfit font-bold text-brand-900 text-xs flex items-center gap-1.5 mb-2">
                <CheckCircle2 size={14} className="text-brand-500" />
                <span>{t('treatment')}</span>
              </h5>
              <p className="text-xs text-slate-700 leading-relaxed font-medium">
                {result?.treatment}
              </p>
            </div>

            {/* Warning Disclaimer */}
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-2xl flex gap-3 items-start text-[11px] text-amber-800 leading-relaxed">
              <ShieldAlert size={16} className="text-accent-amber shrink-0 mt-0.5" />
              <p>{t('disclaimer')}</p>
            </div>
          </div>
        )}
      </div>

      {/* History Log List */}
      {diseaseHistory.length > 0 && (
        <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
          <h3 className="font-outfit font-bold text-slate-800 text-sm flex items-center gap-1.5 mb-4 border-b border-slate-100 pb-2">
            <Clock size={16} className="text-slate-400" />
            <span>Scan Log History</span>
          </h3>
          <div className="space-y-3">
            {diseaseHistory.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setResult(item);
                  setSelectedImage(item.imageUrl || null);
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/50 border border-slate-100 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt=""
                      className="h-10 w-10 object-cover rounded-lg border"
                    />
                  )}
                  <div>
                    <h5 className="text-xs font-bold text-slate-800">
                      {item.diseaseName.split(' (')[0]}
                    </h5>
                    <p className="text-[10px] text-slate-400 font-medium">
                      {item.cropName} • {item.date}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold text-brand-900 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded-lg">
                    {item.confidence}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};