import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FormScreen from './FormScreen';
import Screen from './Screen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Form Screen">
        <Stack.Screen
          name="Form Screen"
          component={FormScreen}
          options={{ title: 'Student Record Submission' }}
        />
        <Stack.Screen
          name="Confirmation"
          component={Screen}
          options={{ title: 'Submission Successful' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}