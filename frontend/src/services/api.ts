import { Beverage } from '../App';

const API_Base = 'http://localhost:8000/api';

export const api = {
    async getRecommendations(timeOfDay: string): Promise<any[]> {
        try {
            const response = await fetch(`${API_Base}/recommend`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ time_of_day: timeOfDay, weather: 'sunny' })
            });
            if (!response.ok) throw new Error('API Error');
            return await response.json();
        } catch (error) {
            console.warn("Backend not available, using local logic");
            return [];
        }
    },

    async predictDemand(day: number, hour: number) {
        try {
            const response = await fetch(`${API_Base}/predict-demand`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ day_of_week: day, hour: hour })
            });
            return await response.json();
        } catch (error) {
            return null;
        }
    },

    async getStockPrediction() {
        try {
            const response = await fetch(`${API_Base}/stock-prediction`);
            return await response.json();
        } catch (error) {
            return [];
        }
    }
};
