'use client';
import { useState, useEffect } from 'react';
import { heroRoles } from '@/data/heroes';
import { itemRoles } from '@/data/items';
export default function DotaRandomizer() {
  const [heroRole, setHeroRole] = useState('any');
  const [itemRole, setItemRole] = useState('any');
  const [randomHero, setRandomHero] = useState(null);
  const [randomItems, setRandomItems] = useState([]);
  const [allowDuplicates, setAllowDuplicates] = useState(false);
  const [isRandomizing, setIsRandomizing] = useState(false);
  const [shufflingHero, setShufflingHero] = useState(null);
  const [shufflingItems, setShufflingItems] = useState([]);
  
  // Состояния для колеса удачи
  const [isWheelSpinning, setIsWheelSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [wheelResult, setWheelResult] = useState(null);

  const getRandomElement = (array) => {
    return array[Math.floor(Math.random() * array.length)];
  };

  const generateRandomSelection = () => {
    setIsRandomizing(true);

    // Get available heroes and items
    const availableHeroes = heroRole === 'any' ? heroRoles.any : heroRoles[heroRole];
    const availableItems = itemRole === 'any' ? itemRoles.any : itemRoles[itemRole];

    // Start shuffling animation
    let shuffleCount = 0;
    const maxShuffles = 15;
    const shuffleInterval = setInterval(() => {
      const tempHero = getRandomElement(availableHeroes);
      setShufflingHero(tempHero);

      const tempItems = [];
      for (let i = 0; i < 6; i++) {
        tempItems.push(getRandomElement(availableItems));
      }
      setShufflingItems(tempItems);

      shuffleCount++;

      if (shuffleCount >= maxShuffles) {
        clearInterval(shuffleInterval);

        const finalHero = getRandomElement(availableHeroes);
        const finalItems = [];
        if (allowDuplicates) {
          for (let i = 0; i < 6; i++) {
            finalItems.push(getRandomElement(availableItems));
          }
        } else {
          if (availableItems.length < 6) {
            alert(`Not enough unique items for ${itemRole} role! Allowing duplicates.`);
            for (let i = 0; i < 6; i++) {
              finalItems.push(getRandomElement(availableItems));
            }
          } else {
            const shuffled = [...availableItems].sort(() => 0.5 - Math.random());
            finalItems.push(...shuffled.slice(0, 6));
          }
        }

        setTimeout(() => {
          setRandomHero(finalHero);
          setRandomItems(finalItems);
          setIsRandomizing(false);
        }, 300);
      }
    }, 100);
  };

  // Функция для вращения колеса удачи
  const spinWheel = () => {
    if (isWheelSpinning) return;
    
    setIsWheelSpinning(true);
    setWheelResult(null);
    
    // Случайное вращение (минимум 3 полных оборота + случайный угол)
    const spins = 3 * 360 + Math.floor(Math.random() * 360);
    const newRotation = wheelRotation + spins;
    
    setWheelRotation(newRotation);
    
    // Определяем результат после завершения анимации
    setTimeout(() => {
      const normalizedRotation = newRotation % 360;
      const result = normalizedRotation < 180 ? "нельзя в доту" : "можно и в доту";
      setWheelResult(result);
      setIsWheelSpinning(false);
    }, 3000);
  };

  const roles = ['support', 'carry', 'mid', 'tank', 'any'];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-400">
          Dota 2 Randomizer
        </h1>

        {/* Role Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="result-card rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-center">Hero Role</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {roles.map(role => (
                <button
                  key={`hero-${role}`}
                  className={`role-button px-4 py-2 rounded-lg font-medium transition-all ${
                    heroRole === role 
                      ? 'bg-blue-600 text-white scale-105' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setHeroRole(role)}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="result-card rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-4 text-center">Item Role</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {roles.map(role => (
                <button
                  key={`item-${role}`}
                  className={`role-button px-4 py-2 rounded-lg font-medium transition-all ${
                    itemRole === role 
                      ? 'bg-green-600 text-white scale-105' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setItemRole(role)}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Duplicate Items Toggle */}
        <div className="result-card rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-center">Item Settings</h2>
          <div className="flex items-center justify-center space-x-4">
            <span className={`font-medium transition-colors ${
              allowDuplicates ? 'text-gray-400' : 'text-green-400'
            }`}>
              No Duplicates
            </span>
            <button
              onClick={() => setAllowDuplicates(!allowDuplicates)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${
                allowDuplicates ? 'bg-purple-600' : 'bg-gray-700'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-all duration-300 ${
                  allowDuplicates ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`font-medium transition-colors ${
              allowDuplicates ? 'text-purple-400' : 'text-gray-400'
            }`}>
              Allow Duplicates
            </span>
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center mb-8">
          <button
            onClick={generateRandomSelection}
            disabled={isRandomizing}
            className={`bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 transform ${
              isRandomizing 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:from-purple-700 hover:to-pink-700 hover:scale-105'
            }`}
          >
            {isRandomizing ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                Randomizing...
              </div>
            ) : (
              'Generate Random Build'
            )}
          </button>
        </div>

        {/* Results */}
        {(randomHero || isRandomizing) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Hero Result */}
            <div className="result-card rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-center">Your Hero</h2>
              <div className="text-center">
                <div className={`relative mx-auto w-32 h-32 mb-4 rounded-lg overflow-hidden ${
                  isRandomizing ? 'animate-pulse' : ''
                }`}>
                  <img 
                    src={`/hero/${isRandomizing ? shufflingHero : randomHero}.png`}
                    alt={isRandomizing ? shufflingHero : randomHero}
                    className={`w-full h-full object-contain transition-all duration-200 ${
                      isRandomizing ? 'scale-110 opacity-80' : 'scale-100 opacity-100'
                    }`}
                  />
                </div>
                <p className={`text-xl font-medium capitalize transition-all ${
                  isRandomizing ? 'text-gray-400 animate-pulse' : 'text-white'
                }`}>
                  {isRandomizing 
                    ? (shufflingHero || '').replace(/_/g, ' ')
                    : (randomHero || '').replace(/_/g, ' ')
                  }
                </p>
              </div>
            </div>

            {/* Items Result */}
            <div className="result-card rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4 text-center">Your Items</h2>
              <div className="grid grid-cols-3 gap-4">
                {(isRandomizing ? shufflingItems : randomItems).map((item, index) => (
                  <div 
                    key={index} 
                    className={`text-center transition-all duration-200 ${
                      isRandomizing ? 'transform hover:scale-110' : ''
                    }`}
                  >
                    <div className="relative">
                      <img 
                        src={`/items/${item}_icon.png`}
                        alt={item}
                        className={`mx-auto w-16 h-16 object-contain mb-2 bg-gray-700 rounded-lg p-1 transition-all ${
                          isRandomizing 
                            ? 'scale-110 opacity-70 animate-bounce' 
                            : 'scale-100 opacity-100'
                        }`}
                        style={{
                          animationDelay: isRandomizing ? `${index * 0.1}s` : '0s'
                        }}
                      />
                    </div>
                    <p className={`text-sm capitalize transition-colors ${
                      isRandomizing ? 'text-gray-400' : 'text-white'
                    }`}>
                      {item.replace(/_/g, ' ').replace(' icon', '')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Колесо удачи - ИСПРАВЛЕННАЯ ВЕРСИЯ */}
        <div className="mt-16 result-card rounded-lg p-6">
          <h2 className="text-3xl font-bold text-center mb-8 text-yellow-400">
            Колесо удачи
          </h2>
          
          <div className="flex flex-col items-center">
            {/* Контейнер для колеса и стрелки */}
            <div className="relative mb-8 flex justify-center items-center">
              {/* Увеличенное колесо */}
              <div 
                className={`relative rounded-full border-4 border-yellow-500 overflow-hidden transition-transform duration-3000 ease-out ${
                  isWheelSpinning ? 'ease-out' : ''
                }`}
                style={{ 
                  width: '320px',
                  height: '320px',
                  transform: `rotate(${wheelRotation}deg)`,
                  background: 'conic-gradient(#0dd868ff 0deg 180deg, #d80d0dff 180deg 360deg)'
                }}
              >
                {/* Текст на колесе - исправленное позиционирование */}
                <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-lg text-center w-20">
                  нельзя в доту
                </div>
                <div className="absolute top-1/2 right-1/4 transform translate-x-1/2 -translate-y-1/2 text-white font-bold text-lg text-center w-20">
                  можно и в доту
                </div>
              </div>
              
              {/* Стрелка ВНЕШНЯЯ - исправленное позиционирование */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-6 z-20 rotate-180">
                <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[40px] border-l-transparent border-r-transparent border-b-yellow-400"></div>
              </div>
            </div>

            {/* Кнопка вращения и результат остаются без изменений */}
            <button
              onClick={spinWheel}
              disabled={isWheelSpinning}
              className={`bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 transform ${
                isWheelSpinning 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:from-yellow-600 hover:to-orange-600 hover:scale-105'
              }`}
            >
              {isWheelSpinning ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                  Вращается...
                </div>
              ) : (
                'Крутить колесо!'
              )}
            </button>

            {/* Результат */}
            {wheelResult && (
              <div className={`mt-6 p-4 rounded-lg text-xl font-bold text-center ${
                wheelResult === "можно и в доту" 
                  ? 'bg-green-600 text-white' 
                  : 'bg-red-600 text-white'
              }`}>
                Результат: {wheelResult}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}