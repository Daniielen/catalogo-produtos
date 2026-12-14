import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Home } from '@/pages/home';
import { Details } from '@/pages/details';

import { RootStackParamList } from './navigationTypes';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppRoutes() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={Home}
      />

      <Stack.Screen
        name="Details"
        component={Details}
      />
    </Stack.Navigator>
  );
}

