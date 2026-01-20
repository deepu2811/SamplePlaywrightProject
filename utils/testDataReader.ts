import XLSX from 'xlsx';
import fs, { read } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Reads test data from TestData.xlsx file
 * @param {string} testCaseName - The test case name (primary key) to query
 * @returns {Object|null} - The test data object or null if not found
 */
export function getTestData(testCaseName: string) {
    try {
        // Path to the Excel file

        console.log(`Test Case Name: ${testCaseName}`);
        console.log(`Excel Path: ${path.resolve(__dirname, '../MasterTestData/TestData.xlsx')}`);
        console.log(`__dirname: ${__dirname}`);
        const excelPath = path.resolve(__dirname, '../MasterTestData/TestData.xlsx');
        
        // Read the Excel file
        const workbook = XLSX.readFile(excelPath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON
        const data = XLSX.utils.sheet_to_json(worksheet);
        
        // Find the row matching the test case name
        const testData = data.find((row: any) => row.testcasename === testCaseName);
        console.log(`Test Data: ${JSON.stringify(testData)}`);
        fs.writeFileSync(path.resolve(__dirname, '../testdata', `${testCaseName}.json`), JSON.stringify(testData, null, 2), 'utf8');
        if (!testData) {
            console.warn(`Test case "${testCaseName}" not found in TestData.xlsx`);
            return null;
        }
        const testDatafile = readTestDataFromJson(testCaseName);
        console.log(`Test Data from JSON file: ${testDatafile}`);
        return testDatafile;
    } catch (error) {
        console.error(`Error reading test data: ${(error as Error).message}`);
        throw error;
    }
}

/**
 * Queries test data by test case name and saves it as JSON file
 * @param {string} testCaseName - The test case name (primary key) to query
 * @returns {Object|null} - The test data object or null if not found
 */
export function queryAndSaveTestData(testCaseName: string) {
    try {
        // Get test data
        const testData = getTestData(testCaseName);

        if (!testData) {
            return null;
        }

        // Ensure testdata directory exists
        const testDataDir = path.resolve(__dirname, '../testdata');
        if (!fs.existsSync(testDataDir)) {
            fs.mkdirSync(testDataDir, { recursive: true });
        }

        // Overwrite or create JSON file for this test case name
        const jsonFileName = `${testCaseName}.json`;
        const jsonFilePath = path.join(testDataDir, jsonFileName);

        // Overwrite with latest data
        fs.writeFileSync(jsonFilePath, JSON.stringify(testData, null, 2), 'utf8');
        console.log(`Test data for '${testCaseName}' was overwritten at: ${jsonFilePath}`);
        

        return testData;
    } catch (error) {
        console.error(`Error querying and saving (overwriting) test data: ${(error as Error).message}`);
        throw error;
    }
}

/**
 * Get all test data from the Excel file
 * @returns {Array} - Array of all test data objects
 */
export function getAllTestData() {
    try {
        const excelPath = path.resolve(__dirname, '../TestData.xlsx');
        const workbook = XLSX.readFile(excelPath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(worksheet);
        
        return data;
    } catch (error) {
        console.error(`Error reading all test data: ${(error as Error).message}`);
        throw error;
    }
}


export function readTestDataFromJson(testCaseName: string) {
    try {
        const jsonFilePath = path.resolve(__dirname, '../testdata', `${testCaseName}.json`);
        const testData = fs.readFileSync(jsonFilePath, 'utf8');
        console.log(`Test Data: ${testData}`);
        return JSON.parse(testData);
    } catch (error) {
        console.error(`Error reading test data from JSON file: ${(error as Error).message}`);
        throw error;
    }
}