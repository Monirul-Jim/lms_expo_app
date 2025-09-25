import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

type TimerProps = {
  expireDate: string; // ISO date string
};

const Timer: React.FC<TimerProps> = ({ expireDate }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      const newTime = getTimeLeft();
      setTimeLeft(newTime);

      if (isExpired(newTime)) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expireDate]);

  function getTimeLeft() {
    const now = new Date().getTime();
    const target = new Date(expireDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
  }

  function isExpired(time: typeof timeLeft) {
    return (
      time.days <= 0 &&
      time.hours <= 0 &&
      time.minutes <= 0 &&
      time.seconds <= 0
    );
  }

  const { days, hours, minutes, seconds } = timeLeft;

  const format = (num: number) => String(num).padStart(2, '0');

  return (
    <View style={styles.container}>
      {isExpired(timeLeft) ? (
        <Text style={styles.expired}>মেয়াদ শেষ</Text>
      ) : (
        <Text style={styles.countdown}>
          ⏳ {format(days)}d : {format(hours)}h : {format(minutes)}m : {format(seconds)}s
        </Text>
      )}
    </View>
  );
};

export default Timer;
const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  countdown: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E88E5',
  },
  expired: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E53935',
  },
});
