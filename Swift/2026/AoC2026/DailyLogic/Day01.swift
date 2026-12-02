//
//  Day01.swift
//  AoC2026
//
//  Created by Brock Boland on 12/1/26.
//

protocol DaySolution {
    static var prefix: String { get }
}

extension DaySolution {
    private static  var sampleInputFileName: String {
        return prefix + "-sample"
    }
    
    private static var realInputFileName: String {
        return prefix + "-actual"
    }
    
    static var sampleInput: [String]? {
        return InputReader.contentsOf(filename: sampleInputFileName)
    }
    
    static var realInput: [String]? {
        return InputReader.contentsOf(filename: realInputFileName)
    }
}

struct Day01: DaySolution {
    static var prefix = "01"
    
    private static func keysSortedByCount(input: [String]) -> [Dictionary<String, Int>.Keys.Element] {
        var counts: [String: Int] = [:]
        for line in input {
            if let oldValue = counts[line] {
                counts[line] = oldValue+1
            } else {
                counts[line] = 1
            }
        }
        
        let sortedKeys = counts.keys.sorted { i, j in
            return counts[i]! > counts[j]!
        }
        return sortedKeys
    }
    
    
    static func part1Example() -> String {
        guard let contents = sampleInput else {
            return "Couldn't read input"
        }
        return part1logic(input: contents)
    }
    
    static func part1Real() -> String {
        guard let contents = realInput else {
            return "Couldn't read input"
        }
        return part1logic(input: contents)
    }
    
    private static func part1logic(input: [String]) -> String {
        let sortedKeys = keysSortedByCount(input: input)
        
        let topThreeKeys = sortedKeys.prefix(3)
        var final = 1
        for k in topThreeKeys {
            let keyValue = Int(k)!
            final = final * keyValue
        }
        
        return final.description
    }
    
    
    
    static func part2Example() -> String {
        guard let contents = InputReader.contentsOf(filename: "01-sample") else {
            return "Couldn't read input"
        }
        return part2logic(input: contents)
    }
    
    static func part2Real() -> String {
        guard let contents = InputReader.contentsOf(filename: "01-actual") else {
            return "Couldn't read input"
        }
        return part2logic(input: contents)
    }
    
    private static func part2logic(input: [String]) -> String {
        let sortedKeys = keysSortedByCount(input: input)
        
        let topThreeKeys = sortedKeys.suffix(3)
        var final = 1
        for k in topThreeKeys {
            let keyValue = Int(k)!
            final = final * keyValue
        }
        
        return final.description
        
    }
}
