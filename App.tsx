import { ScreenContent } from 'components/ScreenContent';
import { StatusBar } from 'expo-status-bar';
import './global.css';
import { View, StyleSheet, Text, ScrollView, Image } from 'react-native';

const styles = StyleSheet.create({
  hero: {
    height: '100%',
    width: '100%',
  },
  productImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
  },
});

export default function App() {
  return (
    <>
      <ScrollView>
        <StatusBar style="auto" />
        <Text className="py-14 text-center text-4xl font-semibold italic text-blue-400">
          AquaNusantara
        </Text>
        {/* Hero */}
        <View className="px-4">
          <View className="relative h-48 w-full">
            <Image
              source={require('./assets/hero.jpg')}
              className="rounded-2xl"
              style={styles.hero}
            />
            <View className="absolute inset-0 rounded-2xl bg-[url('./assets/hero.jpg')] bg-cover" />
            <View className="absolute inset-0 items-center justify-center px-6">
              <Text className="text-center text-2xl font-bold text-white">
                Segar dari Laut Nusantara
              </Text>
              <Text className="mt-1 text-center text-white/90">
                Produk perikanan berkualitas, langsung dari nelayan
              </Text>
            </View>
          </View>

          {/* Discovery Section */}
          <View className="mt-6">
            <Text className="mb-3 text-lg font-semibold">Jelajahi</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 16 }}>
              <View className="flex-row">
                <View className="mr-2 rounded-full bg-blue-100 px-4 py-2">
                  <Text className="font-medium text-blue-700">Semua</Text>
                </View>
                <View className="mr-2 rounded-full bg-blue-50 px-4 py-2">
                  <Text className="text-blue-700">Laut</Text>
                </View>
                <View className="mr-2 rounded-full bg-blue-50 px-4 py-2">
                  <Text className="text-blue-700">Budidaya</Text>
                </View>
                <View className="mr-2 rounded-full bg-blue-50 px-4 py-2">
                  <Text className="text-blue-700">Resep</Text>
                </View>
                <View className="rounded-full bg-blue-50 px-4 py-2">
                  <Text className="text-blue-700">Edukasi</Text>
                </View>
              </View>
            </ScrollView>
          </View>

          {/* Fish Products Section */}
          <View className="mt-6">
            <View className="mb-3 flex-row items-center justify-between">
              <Text className="text-lg font-semibold">Produk Ikan</Text>
              <Text className="text-blue-600">Lihat semua</Text>
            </View>

            <View className="flex-row flex-wrap justify-between">
              {[
                {
                  id: 'tuna',
                  name: 'Ikan Tuna',
                  price: 'Rp 75.000/kg',
                  fresh: true,
                  src: require('./assets/tuna.jpg'),
                },
                {
                  id: 'salmon',
                  name: 'Ikan Salmon',
                  price: 'Rp 120.000/kg',
                  fresh: true,
                  src: require('./assets/other-fish.jpg'),
                },
                {
                  id: 'layar',
                  name: 'Ikan Layar',
                  price: 'Rp 45.000/kg',
                  fresh: true,
                  src: require('./assets/sailfish.jpg'),
                },
                {
                  id: 'shell',
                  name: 'Kerang Laut',
                  price: 'Rp 20.000/kg',
                  fresh: true,
                  src: require('./assets/shell.jpg'),
                },
              ].map((p) => (
                <View
                  key={p.id}
                  className="mb-4 w-[48%] overflow-hidden rounded-2xl border border-gray-200 bg-white"
                  style={{ elevation: 2 }}>
                  <View className="relative">
                    <Image source={p.src} style={styles.productImage} />
                    {p.fresh && (
                      <View className="absolute left-2 top-2 rounded-full bg-green-600/90 px-2 py-0.5">
                        <Text className="text-[10px] font-semibold text-white">Segar</Text>
                      </View>
                    )}
                  </View>

                  <View className="p-3">
                    <Text className="font-semibold" numberOfLines={1}>
                      {p.name}
                    </Text>
                    <Text className="mt-0.5 text-sm text-gray-500">{p.price}</Text>

                    <View className="mt-2 flex-row items-center justify-between">
                      <View className="rounded-full bg-blue-50 px-2 py-1">
                        <Text className="text-xs font-medium text-blue-700">Stok Tersedia</Text>
                      </View>
                      <View className="rounded-lg bg-blue-600 px-2.5 py-1">
                        <Text className="text-xs font-semibold text-white">Tambah</Text>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Footer */}
          <View className="mb-6 mt-8 items-center">
            <Text className="text-sm text-gray-400">
              © 2025 AquaNusantara • Semua hak dilindungi
            </Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}
