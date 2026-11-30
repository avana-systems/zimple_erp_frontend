import { StyleSheet, View } from 'react-native';
import { BrandLogo } from './brandLogo';
import { SupportLink } from './supportLink';

export function AuthHeader() {
  return (
    <View style={styles.header}>
      <BrandLogo />
      <SupportLink />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 8 },
});
