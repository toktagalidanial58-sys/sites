#!/bin/bash
cd "$(dirname "$0")"; mkdir -p /tmp/fin
for s in rough light wood dark white old; do python3 room.py $s /tmp/fin/$s 1120 940 64 > /tmp/fin/$s.log 2>&1; date +%T >> /tmp/fin/done; echo $s >> /tmp/fin/done; done
