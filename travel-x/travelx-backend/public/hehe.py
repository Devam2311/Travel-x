import heapq
from collections import defaultdict, namedtuple


class Node:
    def __init__(self, char, freq):
        self.char = char
        self.freq = freq
        self.left = None
        self.right = None


    def __lt__(self, other):
        return self.freq < other.freq


def build_huffman_tree(freq_dict):
    heap = [Node(char, freq) for char, freq in freq_dict.items()]
    heapq.heapify(heap)

    while len(heap) > 1:
        node1 = heapq.heappop(heap)
        node2 = heapq.heappop(heap)

        merged = Node(None, node1.freq + node2.freq)
        merged.left = node1
        merged.right = node2

        heapq.heappush(heap, merged)

    return heap[0]  

def generate_codes(root):
    codes = {}
    def dfs(node, code):
        if node is None:
            return
        if node.char is not None:
            codes[node.char] = code
            return
        dfs(node.left, code + '0')
        dfs(node.right, code + '1')
    dfs(root, '')
    return codes


def huffman_encoding(sequence, freq_dict):
    root = build_huffman_tree(freq_dict)
    codes = generate_codes(root)

    encoded = ''.join(codes[char] for char in sequence)
    return codes, encoded

freq = {'a': 37, 'b': 38, 'c': 25}
sequence = "abacabb"


codes, encoded_sequence = huffman_encoding(sequence, freq)

print("Huffman Codes:", codes)
