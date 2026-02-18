import { View, Text, I18nManager, Button } from 'react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import LangChangerComponent from './LangChangerComponent';

export default function App() {
  const { t } = useTranslation();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{t('welcome')}</Text>
      <LangChangerComponent />
    </View>
  );
}
