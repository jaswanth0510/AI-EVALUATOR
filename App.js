import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider } from 'react-native-paper';

// Import your screen components
import IdeaSubmissionScreen from './screens/IdeaSubmissionScreen';
import IdeaListingScreen from './screens/IdeaListingScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="IdeaSubmission">
          <Stack.Screen
            name="IdeaSubmission"
            component={IdeaSubmissionScreen}
            options={{ title: 'Submit Startup Idea' }}
          />
          <Stack.Screen
            name="IdeaListing"
            component={IdeaListingScreen}
            options={{ title: 'Ideas Listing' }}
          />
          <Stack.Screen
            name="Leaderboard"
            component={LeaderboardScreen}
            options={{ title: 'Leaderboard' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
