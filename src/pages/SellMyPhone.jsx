import { useEffect, useState } from 'react';
import axios from 'axios';
import StepProgress from '../components/steps/StepProgress';
import Step1Brand from '../components/steps/Step1Brand';
import Step2Model from '../components/steps/Step2Model';
import Step3Variant from '../components/steps/Step3Variant';
import Step4Questions from '../components/steps/Step4Questions';
import Step5Defects from '../components/steps/Step5Defects';
import ResultDisplay from '../components/ResultDisplay';
import { brands as dummyBrands, sampleModels, sampleVariants } from '../data/dummyData';

const API_URL = 'http://demo.shalominternationalfive.com/api';

function SellMyPhone() {
  const [step, setStep] = useState(1);
  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(null);
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [defects, setDefects] = useState([]);
  const [answers, setAnswers] = useState({});
  const [selectedDefects, setSelectedDefects] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCatalog = async () => {
      try {
        const [brandsResponse, questionsResponse, defectsResponse] = await Promise.all([
          axios.get(`${API_URL}/brands`),
          axios.get(`${API_URL}/questions`),
          axios.get(`${API_URL}/defects`),
        ]);

        setBrands(brandsResponse.data.data || []);
        setQuestions(questionsResponse.data.data || []);
        setDefects(defectsResponse.data.data || []);
      } catch (err) {
        setBrands(dummyBrands);
        setModels(sampleModels);
        setVariants(sampleVariants);
        setQuestions([]);
        setDefects([]);
      }
    };

    loadCatalog();
  }, []);

  const handleBrandSelect = async (brandId) => {
    setLoading(true);
    setSelectedBrand(brandId);
    setSelectedModel(null);
    setSelectedVariant(null);
    setResult(null);
    try {
      const response = await axios.get(`${API_URL}/brands/${brandId}/models`);
      setModels(response.data.data || []);
    } catch (err) {
      setModels(sampleModels);
    }
    setLoading(false);
  };

  const handleModelSelect = async (modelId) => {
    setLoading(true);
    setSelectedModel(modelId);
    setSelectedVariant(null);
    setResult(null);
    try {
      const response = await axios.get(`${API_URL}/models/${modelId}/variants`);
      setVariants(response.data.data || []);
    } catch (err) {
      setVariants(sampleVariants);
    }
    setLoading(false);
  };

  const handleVariantSelect = (variantId) => {
    setSelectedVariant(variantId);
  };

  const handleQuestionAnswer = (questionId, optionName) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionName }));
  };

  const toggleDefect = (defectId) => {
    setSelectedDefects((prev) =>
      prev.includes(defectId) ? prev.filter((item) => item !== defectId) : [...prev, defectId],
    );
  };

  const calculatePrice = async () => {
    if (!selectedVariant) return;

    setLoading(true);
    const payload = {
      variant_id: selectedVariant,
      questions: questions.map((question) => ({
        question_id: question.id,
        selected_option: answers[question.id] || 'Yes',
      })),
      defects: selectedDefects,
    };

    const response = await axios.post(`${API_URL}/calculate-price`, payload);
    setResult(response.data.data);
    setLoading(false);
  };

  const canNext = () => {
    if (step === 1) return selectedBrand !== null;
    if (step === 2) return selectedModel !== null;
    if (step === 3) return selectedVariant !== null;
    if (step === 4) return questions.length === 0 || Object.keys(answers).length === questions.length;
    return true;
  };

  const stepContent = () => {
    switch (step) {
      case 1:
        return <Step1Brand brands={brands} selectedBrand={selectedBrand} onSelect={handleBrandSelect} />;
      case 2:
        return <Step2Model models={models} selectedModel={selectedModel} onSelect={handleModelSelect} />;
      case 3:
        return <Step3Variant variants={variants} selectedVariant={selectedVariant} onSelect={handleVariantSelect} />;
      case 4:
        return <Step4Questions questions={questions} answers={answers} onAnswer={handleQuestionAnswer} />;
      case 5:
        return <Step5Defects defects={defects} selectedDefects={selectedDefects} onToggle={toggleDefect} />;
      default:
        return null;
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="mb-3">Sell Your Old Phone</h2>
              <p className="text-muted">Follow the steps to get an instant offer for your phone.</p>

              <StepProgress currentStep={step} />
              {stepContent()}

              <div className="d-flex justify-content-between mt-4">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setStep((prev) => Math.max(prev - 1, 1))}
                  disabled={step === 1}
                >
                  Previous
                </button>
                {step < 5 ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => setStep((prev) => Math.min(prev + 1, 5))}
                    disabled={!canNext()}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    className="btn btn-success"
                    onClick={calculatePrice}
                    disabled={!selectedVariant || loading}
                  >
                    {loading ? 'Calculating...' : 'Get Exact Value'}
                  </button>
                )}
              </div>

              <ResultDisplay result={result} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellMyPhone;
