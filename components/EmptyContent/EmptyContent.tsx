import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';

const EmptyContent: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text>কোনো কোর্স পাওয়া যায়নি</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default EmptyContent;
