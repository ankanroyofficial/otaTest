import { View, Text, I18nManager, Button } from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LangChangerComponent from './LangChangerComponent';
import i18n from './src/shared/i18n';
export default function App() {
  const { t } = useTranslation();
  let textAlign: 'right' | 'left' = i18n.language == 'ar' ? 'right' : 'left';
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Text style={{ textAlign: textAlign }}>{t('welcome')}</Text>
      <LangChangerComponent />
    </View>
  );
}
