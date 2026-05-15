import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import GoogleFit from 'react-native-google-fit';

const StepTracker = () => {
  const [steps, setSteps] = useState(0);

  useEffect(() => {
    const options = {
      scopes: [
        GoogleFit.SCOPES.FITNESS_ACTIVITY_READ,
      ],
    };

    GoogleFit.authorize(options)
      .then(authResult => {
        if (authResult.success) {
          fetchStepCount();
        } else {
          console.log("Google Fit authorization failed", authResult);
        }
      })
      .catch(error => console.log("Google Fit error:", error));
  }, []);

  const fetchStepCount = () => {
    const today = new Date();
    const options = {
      startDate: today.toISOString(), 
      endDate: new Date().toISOString(), 
    };

    GoogleFit.getDailyStepCountSamples(options)
      .then(results => {
        if (results.length > 0) {
          const totalSteps = results[0]?.steps.reduce((acc, curr) => acc + curr.value, 0);
          setSteps(totalSteps);
        }
      })
      .catch(error => console.log("Step count error:", error));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Steps: {steps}</Text>
      <Button title="Refresh Steps" onPress={fetchStepCount} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 20, fontWeight: 'bold' },
});

export default StepTracker;
