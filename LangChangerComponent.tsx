import { View, Text, Button, I18nManager } from 'react-native';
import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from './src/shared/i18n';

export default function LangChangerComponent() {
  const changeLanguage = async (option: any) => {
    console.log(option);
    if (!option) return;
    // const lng = option.value;
    const lng = option.value;
    const currentLangIsRtl = i18n.language === 'ar';
    const newLangIsRtl = lng === 'ar';

    console.log({ currentLangIsRtl, newLangIsRtl });

    await i18n.changeLanguage(lng);
    await AsyncStorage.setItem('language', lng);
    if (currentLangIsRtl !== newLangIsRtl) {
      I18nManager.forceRTL(newLangIsRtl);
    }
  };
  return (
    <View style={{ marginTop: 20, gap: 10 }}>
      <Button title="English" onPress={() => changeLanguage({ value: 'en' })} />
      <Button title="العربية" onPress={() => changeLanguage({ value: 'ar' })} />
    </View>
  );
}
