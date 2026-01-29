import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { questions } from '../questions';

export default function Quiz() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState({});
  const router = useRouter();

  const currentQuestion = questions[currentIdx];

  const handleAnswer = (key) => {
    // 1. Track the score as they answer
    const isCorrect = key === currentQuestion.answer;
    const prevWasCorrect = answers[currentIdx] === currentQuestion.answer;

    let newScore = score;
    if (isCorrect && !prevWasCorrect) {
      newScore += 1;
    } else if (!isCorrect && prevWasCorrect) {
      newScore -= 1;
    }

    setScore(newScore);
    setAnswers({ ...answers, [currentIdx]: key });
  };

  const finishQuiz = () => {
    // 2. Navigate and pass the final score to the results screen
    router.push({ 
      pathname: '/results', 
      params: { finalScore: score.toString() } 
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.progress}>Question {currentIdx + 1} of {questions.length}</Text>
      
      <View style={styles.card}>
        <Text style={styles.questionText}>{currentQuestion.question}</Text>

        {Object.keys(currentQuestion.choices).map((key) => (
          <TouchableOpacity 
            key={key} 
            style={[styles.option, answers[currentIdx] === key && styles.selected]} 
            onPress={() => handleAnswer(key)}
          >
            <Text style={styles.optionText}>{key}: {currentQuestion.choices[key]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.navRow}>
        <Button title="Previous" disabled={currentIdx === 0} onPress={() => setCurrentIdx(c => c - 1)} />
        {currentIdx === questions.length - 1 ? (
          <Button title="Finish" color="#28a745" onPress={finishQuiz} />
        ) : (
          <Button title="Next" onPress={() => setCurrentIdx(c => c + 1)} />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#121212', justifyContent: 'center' },
  progress: { textAlign: 'center', marginBottom: 10, color: '#aaa' },
  card: { backgroundColor: '#1e1e1e', padding: 20, borderRadius: 15, elevation: 5 },
  questionText: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  option: { padding: 15, borderWidth: 1, borderColor: '#333', borderRadius: 10, marginVertical: 5 },
  selected: { backgroundColor: '#4CAF50', borderColor: '#4CAF50' },
  optionText: { color: '#fff' },
  navRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 30 }
});