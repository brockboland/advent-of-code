//
//  DailyLogicTests.swift
//  AoC2026
//
//  Created by Brock Boland on 12/1/26.
//


import Testing
@testable import AoC2026

struct Day01Test {
    
    struct Part1 {
        @Test func withSampleInput() async throws {
            #expect(Day01.part1Example() == "186276")
        }
        
        @Test func withRealInput() async throws {
            #expect(Day01.part1Real() == "183804900")
        }
    }
    
    struct Part2 {
        @Test func withSampleInput() async throws {
            #expect(Day01.part2Example() == "193050")
        }
        
        @Test func withRealInput() async throws {
            #expect(Day01.part2Real() == "205555632")
        }
    }
}
