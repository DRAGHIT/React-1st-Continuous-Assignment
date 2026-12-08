import { SymbolView } from 'expo-symbols';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View className="flex-1 bg-slate-100 items-center">
        <View className="flex-1 w-full max-w-[460px] bg-slate-50">
          {/* Header */}
          <View className="bg-indigo-700 px-5 pt-5 pb-7 rounded-b-3xl">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center flex-1 pr-3">
                <View className="w-10 h-10 rounded-2xl bg-white/15 items-center justify-center mr-3">
                  <SymbolView
                    name={{ ios: 'bag.fill', android: 'shopping_bag', web: 'shopping_bag' }}
                    size={20}
                    tintColor="#ffffff"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-2xl font-extrabold text-white tracking-tight">
                    CampusStore
                  </Text>
                  <Text className="text-xs text-indigo-100 mt-0.5">
                    Ready for your next class
                  </Text>
                </View>
              </View>

              <View className="bg-white/15 border border-white/25 px-3 py-1.5 rounded-full flex-row items-center">
                <SymbolView
                  name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
                  size={13}
                  tintColor="#e0e7ff"
                />
                <Text className="text-xs font-semibold text-white ml-1">
                  North Quad
                </Text>
              </View>
            </View>

            {/* Uncontrolled Search Input (Assignment 1) */}
            <View className="mt-5 bg-white rounded-2xl px-4 py-3 flex-row items-center border border-indigo-200">
              <SymbolView
                name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
                size={18}
                tintColor="#64748b"
              />
              <TextInput
                placeholder="Search notebooks, snacks, bottles, study gear..."
                placeholderTextColor="#94a3b8"
                className="flex-1 ml-2.5 text-sm text-slate-900"
                accessibilityLabel="Search campus essentials"
              />
            </View>
          </View>

          {/* Scrollable Content */}
          <ScrollView
            className="flex-1"
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Shop by Category Intro Section */}
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-lg font-bold text-slate-900">
                Shop by Category
              </Text>
              <View className="bg-indigo-100 px-2.5 py-1 rounded-full">
                <Text className="text-xs font-semibold text-indigo-700">
                  Campus Catalog
                </Text>
              </View>
            </View>

            <View className="bg-white rounded-2xl p-5 border border-slate-200">
              <Text className="text-sm text-slate-600 leading-5">
                Browse everyday campus essentials curated for students — from
                lecture notebooks and study gear to quick snacks, insulated
                bottles, and dorm room staples.
              </Text>

              {/* Static Department Highlights */}
              <View className="mt-4 pt-4 border-t border-slate-100 gap-3">
                <View className="flex-row items-center">
                  <View className="w-9 h-9 rounded-xl bg-indigo-50 items-center justify-center mr-3">
                    <SymbolView
                      name={{ ios: 'book', android: 'menu_book', web: 'menu_book' }}
                      size={18}
                      tintColor="#4338ca"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-slate-800">
                      Stationery &amp; Study Gear
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5">
                      Notebooks, gel pens, highlighters, and lab pads
                    </Text>
                  </View>
                </View>

                <View className="flex-row items-center">
                  <View className="w-9 h-9 rounded-xl bg-amber-50 items-center justify-center mr-3">
                    <SymbolView
                      name={{ ios: 'cup.and.saucer', android: 'local_cafe', web: 'local_cafe' }}
                      size={18}
                      tintColor="#b45309"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-slate-800">
                      Snacks &amp; Hydration
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5">
                      Energy bars, instant coffee, and insulated bottles
                    </Text>
                  </View>
                </View>

                <View className="flex-row items-center">
                  <View className="w-9 h-9 rounded-xl bg-emerald-50 items-center justify-center mr-3">
                    <SymbolView
                      name={{ ios: 'bed.double', android: 'bed', web: 'bed' }}
                      size={18}
                      tintColor="#047857"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-slate-800">
                      Hostel &amp; Room Essentials
                    </Text>
                    <Text className="text-xs text-slate-500 mt-0.5">
                      Desk lamps, extension cords, and organizers
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {/* Campus Info Banner */}
            <View className="bg-amber-50 rounded-2xl p-4 mt-4 border border-amber-200">
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center">
                  <SymbolView
                    name={{ ios: 'clock', android: 'schedule', web: 'schedule' }}
                    size={16}
                    tintColor="#92400e"
                  />
                  <Text className="text-sm font-semibold text-amber-900 ml-1.5">
                    Student Union Pickup Desk
                  </Text>
                </View>
                <Text className="text-xs font-semibold text-amber-800">
                  8:00 AM - 9:00 PM
                </Text>
              </View>
              <Text className="text-xs text-amber-800 leading-4 mt-2">
                Check item availability across campus departments before heading
                to your next lecture.
              </Text>
            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#4338ca',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
});
