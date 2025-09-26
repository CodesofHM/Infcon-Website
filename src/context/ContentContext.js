import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchContentData } from '../services/api';

const ContentContext = createContext();

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};

// Fallback content data when API fails
const fallbackContent = {
  // Home Section
  'home_title1_bold': 'World\'s 1st',
  'home_title1': 'Oral Natural Therapy for',
  'home_title2_bold': 'Psoriasis',
  'home_title2': '- Tinefcon',
  'home_subtitle': 'Patented | Clinically Proven',
  'home_button_text_1': '15000+ Dermatologist Recommendations',
  'home_button_text_2': '10 Million+ Patients',
  
  // About Section
  'about_main_heading': 'About Psoriasis',
  'about_sub_title1': 'What is Psoriasis?',
  'about_sub_title1_descriptions1': 'A Skin condition caused by rapid skin cell buildup & immune dysfunction.',
  'about_sub_title1_descriptions2': 'Characterized by red, patchy, flaky skin with silvery scales.',
  'about_sub_title2': 'What happens in Psoriasis?',
  'about_sub_title2_descriptions1': '1. Triggered by an overactive immune system',
  'about_sub_title2_descriptions2': '2. Occurs due to an immune system malfunction',
  'about_sub_title2_descriptions3': '3. This results in buildup of dead skin, forming visible plaques & scales.',
  'about_globally_text1': 'Psoriasis affects',
  'about_globally_text2': 'Globally',
  'about_globally_number': '125 Million',
  'about_india_text1': 'Affecting',
  'about_india_text2': 'alone in India.',
  'about_india_number': '14 Million',
  
  // Global Presence Section
  'global_presence_main_title': 'Global Presence',
  'global_presence_subtitle': 'Interested in becoming our partners for your Country?',
  'global_presence_email': 'info@tinefcon.co.in',
  'global_presence_count': '20+',
  'global_presence_count_text': 'Countries',
  
  // History Section
  'history_title': 'Our History',
  'history_subtitle1': 'Tinefcon\'s story is a testament to',
  'history_subtitle2': 'visionary research, pioneering science, and strategic global expansion.',
  'history_years_count': '10+',
  'history_years_text': 'Years',
  'history_research_text': 'Long research',
  'history_clinical_trials_title': 'Clinical Trials',
  'history_patented_countries_count': '35+',
  'history_patented_countries_text': 'Patented Countries',
  'history_patients_count': '500+',
  'history_patients_text': 'Patients Tested',
  'history_countries_count': '20+',
  'history_countries_text': 'Countries',
  'history_pasi_score': '75%',
  'history_pasi_text': 'PASI Score Improvement',
  'history_year1': '2001',
  'history_title1': 'Research Begins',
  'history_description1': 'Dr. Swati Piramal inspires groundbreaking R&D to develop a novel oral therapy for Psoriasis.',
  'history_description1_2': 'novel oral therapy for Psoriasis.',
  'history_year2': '2006',
  'history_title2': 'Patent Secured',
  'history_description2_1': 'Tinefcon\'s unique plant-based formulation and method are',
  'history_description2_2': 'globally patented.',
  'history_year3': '2006-2011',
  'history_title3': 'Innovation & Validation',
  'history_description3_1': '5+ years of intensive research',
  'history_description3_2': 'to lead to a scientifically backed,',
  'history_description3_3': 'clinically validated therapy.',
  'history_description3_4': 'clinically validated therapy.',
  'history_year4': '2021',
  'history_title4': 'New Global Chapter',
  'history_description4': 'Invex Health acquires exclusive rights to manufacture and market Tinefcon globally.',
  'history_description4_2': 'exclusive rights to manufacture and market Tinefcon globally.',
  'history_year5': '2022-2025',
  'history_description5': 'Expanded to 15+ countries including India.',
  'history_description5_2': '15+ countries including India.',
  'history_investment_amount': '$6.9M+',
  'history_investment_title': 'Invested',
  'history_investment_description1': 'Investment in',
  'history_investment_description2': 'Research & Development',
  'history_investment_description3': 'to advance our breakthrough therapy.',
  
  // Product Section
  'product_title': 'Our Products',
  'product_brandname': 'Tinefcon',
  'product_brand_subtitle': 'Psoriasis Care',
  'product_brand_tagline': 'Revolutionizing Natural Care',
  
  // Results Section
  'results_main_title': 'Results',
  'results_duration': '3 Months',
  
  // Marketing Section
  'marketing_main_title': 'Marketing Support',
  'marketing_subtitle': 'We support our partners by helping strategize product launches and providing key materials for pre-launch activities.',
  
  // Footer
  'footer_end_text': 'Tinefcon®'
};

export const ContentProvider = ({ children }) => {
  const [contentData, setContentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      try {
        setLoading(true);
        const data = await fetchContentData();
        if (data && data.success && data.data) {
          setContentData(data);
          setError(null);
          setUseFallback(false);
        } else {
          throw new Error('Invalid API response');
        }
      } catch (err) {
        console.error('Failed to load content from API, using fallback:', err);
        setError(err.message);
        setUseFallback(true);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, []);

  const getContent = (type) => {
    if (useFallback) {
      return fallbackContent[type] || '';
    }
    
    if (!contentData || !contentData.data) return '';
    const item = contentData.data.find(item => item.type === type);
    return item ? item.content : '';
  };

  const value = {
    contentData,
    loading,
    error,
    getContent,
    useFallback,
  };

  return (
    <ContentContext.Provider value={value}>
      {children}
    </ContentContext.Provider>
  );
}; 