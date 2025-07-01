'use client';

import { useState } from 'react';

export default function ReinforcePage() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [targetLevel, setTargetLevel] = useState(1);
  const [itemPrice, setItemPrice] = useState(0);

  // 강화 확률 (실제 DNF 확률과 다를 수 있음)
  const reinforceRates: Record<number, number> = {
    1: 95,
    2: 90,
    3: 85,
    4: 80,
    5: 75,
    6: 70,
    7: 65,
    8: 60,
    9: 55,
    10: 50,
    11: 45,
    12: 40,
    13: 35,
    14: 30,
    15: 25,
  };

  // 강화 비용 (예시)
  const reinforceCosts: Record<number, number> = {
    1: 1000,
    2: 2000,
    3: 4000,
    4: 8000,
    5: 16000,
    6: 32000,
    7: 64000,
    8: 128000,
    9: 256000,
    10: 512000,
    11: 1024000,
    12: 2048000,
    13: 4096000,
    14: 8192000,
    15: 16384000,
  };

  const calculateReinforceExpectedCost = (from: number, to: number): number => {
    if (from >= to) return 0;
    
    let totalCost = 0;
    for (let level = from + 1; level <= to; level++) {
      const successRate = reinforceRates[level] || 50;
      const cost = reinforceCosts[level] || 1000000;
      const expectedAttempts = 100 / successRate;
      totalCost += cost * expectedAttempts;
    }
    
    return Math.round(totalCost);
  };

  const calculateFailureRecovery = (): number => {
    // 실패 시 아이템 복구 비용 (아이템 가격의 일정 비율)
    return Math.round(itemPrice * 0.1);
  };

  const expectedCost = calculateReinforceExpectedCost(currentLevel, targetLevel);
  const failureRecoveryCost = calculateFailureRecovery();
  const totalExpectedCost = expectedCost + failureRecoveryCost;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">강화 계산기</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 좌측: 입력 폼 */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">강화 정보 입력</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                현재 강화 수치
              </label>
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(Number(e.target.value))}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                {Array.from({ length: 16 }, (_, i) => (
                  <option key={i} value={i}>
                    +{i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                목표 강화 수치
              </label>
              <select
                value={targetLevel}
                onChange={(e) => setTargetLevel(Number(e.target.value))}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              >
                {Array.from({ length: 16 }, (_, i) => (
                  <option key={i} value={i} disabled={i <= currentLevel}>
                    +{i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                아이템 가격 (골드)
              </label>
              <input
                type="number"
                value={itemPrice}
                onChange={(e) => setItemPrice(Number(e.target.value))}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="아이템 가격을 입력하세요"
                min="0"
              />
            </div>
          </div>
        </div>

        {/* 우측: 계산 결과 */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">예상 비용</h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">강화 단계</span>
              <span className="font-medium">+{currentLevel} → +{targetLevel}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">예상 강화 비용</span>
              <span className="font-medium text-blue-600">
                {expectedCost.toLocaleString()} 골드
              </span>
            </div>

            <div className="flex justify-between items-center py-3 border-b">
              <span className="text-gray-600">실패 시 복구 비용</span>
              <span className="font-medium text-orange-600">
                {failureRecoveryCost.toLocaleString()} 골드
              </span>
            </div>

            <div className="flex justify-between items-center py-3 bg-gray-50 px-4 rounded-lg">
              <span className="font-semibold text-gray-900">총 예상 비용</span>
              <span className="font-bold text-lg text-red-600">
                {totalExpectedCost.toLocaleString()} 골드
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 강화 확률 표 */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">강화 확률표</h2>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  강화 수치
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  성공 확률
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  강화 비용
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  예상 시도 횟수
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {Array.from({ length: 15 }, (_, i) => {
                const level = i + 1;
                const rate = reinforceRates[level];
                const cost = reinforceCosts[level];
                const attempts = Math.round(100 / rate);
                
                return (
                  <tr key={level} className={level > currentLevel && level <= targetLevel ? 'bg-blue-50' : ''}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      +{level}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {rate}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {cost.toLocaleString()} 골드
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      약 {attempts}회
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 text-sm text-gray-500">
          <p>* 이 확률표는 예시이며, 실제 게임과 다를 수 있습니다.</p>
          <p>* 파란색으로 표시된 구간이 선택한 강화 범위입니다.</p>
        </div>
      </div>

      {/* 추가 정보 */}
      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-yellow-800 mb-2">주의사항</h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• 강화는 확률 기반이므로 실제 비용은 계산값과 다를 수 있습니다.</li>
          <li>• 강화 실패 시 강화 수치가 하락하거나 아이템이 파괴될 수 있습니다.</li>
          <li>• 보호 아이템 사용 시 비용이 추가로 발생할 수 있습니다.</li>
          <li>• 이 계산기는 참고용이며, 실제 게임과는 차이가 있을 수 있습니다.</li>
        </ul>
      </div>
    </div>
  );
} 