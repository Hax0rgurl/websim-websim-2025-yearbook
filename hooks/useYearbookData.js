import React, { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@websim/use-query';
import { room } from '../utils.js';
import { getGradeFromJoinDate } from '../utils.js';
import { SLOTS_PER_PAGE, GRADE_SECTIONS } from '../constants.js';

const AUTOGRAPH_PAGE_COUNT = 7;

export function useYearbookData(roomInitialized) {
  const studentsQuery = useQuery(roomInitialized ? room.collection('student') : null);
  const autographsQuery = useQuery(roomInitialized ? room.collection('autograph') : null);
  const showcasesQuery = useQuery(roomInitialized ? room.collection('showcase') : null);

  const rawStudents = studentsQuery?.data || [];
  const autographs = autographsQuery?.data || [];
  const showcases = showcasesQuery?.data || [];
  
  const loading = studentsQuery?.loading || autographsQuery?.loading || showcasesQuery?.loading;

  const { processedStudents, sections, totalPages } = useMemo(() => {
    // 1. De-duplicate students
    const uniqueStudentMap = new Map();
    rawStudents.forEach(student => {
      if (student.name && !uniqueStudentMap.has(student.name)) {
        uniqueStudentMap.set(student.name, student);
      }
    });
    const uniqueStudents = Array.from(uniqueStudentMap.values());

    // 2. Group by grade
    const studentsByGrade = { Senior: [], Junior: [], Sophomore: [], Freshman: [] };
    uniqueStudents.forEach(student => {
      const grade = getGradeFromJoinDate(student.join_date);
      if (grade && studentsByGrade[grade]) {
        studentsByGrade[grade].push(student);
      }
    });

    // 3. Sort each group alphabetically
    for (const grade in studentsByGrade) {
      studentsByGrade[grade].sort((a, b) => a.name.localeCompare(b.name));
    }
    
    // 4. Calculate dynamic page layout
    const dynamicSections = {};
    let pageCounter = 1; // Page 0 is cover

    dynamicSections['Contents'] = { start: 1, end: 1, grade: null, type: 'contents' };
    pageCounter++;
    
    GRADE_SECTIONS.forEach(grade => {
        const sectionName = `${grade} Photos`;
        const numStudents = studentsByGrade[grade]?.length || 0;
        const pageCount = Math.max(1, Math.ceil(numStudents / SLOTS_PER_PAGE));

        dynamicSections[sectionName] = {
            start: pageCounter,
            end: pageCounter + pageCount - 1,
            grade: grade,
            type: 'students'
        };
        pageCounter += pageCount;
    });

    dynamicSections['Autographs'] = {
        start: pageCounter,
        end: pageCounter + AUTOGRAPH_PAGE_COUNT - 1,
        grade: null,
        type: 'autographs'
    };
    pageCounter += AUTOGRAPH_PAGE_COUNT;
    
    const finalTotalPages = pageCounter;

    return { processedStudents: studentsByGrade, sections: dynamicSections, totalPages: finalTotalPages };
  }, [rawStudents]);

  const getSectionForPage = (pageNum) => {
    if (pageNum === 0) return { name: 'Cover', type: 'cover' };
    for (const sectionName in sections) {
        const section = sections[sectionName];
        if (pageNum >= section.start && pageNum <= section.end) {
            return { name: sectionName, ...section };
        }
    }
    return null;
  };

  return {
    rawStudents,
    autographs,
    showcases,
    loading,
    processedStudents,
    sections,
    totalPages,
    getSectionForPage
  };
}